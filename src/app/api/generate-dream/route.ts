import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { dreamText } = await req.json();

    if (!dreamText) {
      return NextResponse.json({ error: 'Dream description is required' }, { status: 400 });
    }

    let imageUrl = '';
    const apiKey = process.env.GEMINI_API_KEY;

    // 1. Try Real AI Generation
    if (apiKey) {
      try {
        console.log('Attempting to generate image with Gemini/Imagen...');
        // Using direct REST fetch for Imagen 4.0 as it's often more reliable for the 'predict' endpoint than the generic SDK methods in early preview
        const model = 'imagen-4.0-generate-001';
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:predict?key=${apiKey}`;

        const apiResponse = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            instances: [{ prompt: dreamText }],
            parameters: { sampleCount: 1, aspectRatio: "16:9" }
          })
        });

        if (!apiResponse.ok) {
          const errText = await apiResponse.text();
          throw new Error(`Gemini API Error ${apiResponse.status}: ${errText}`);
        }

        const data = await apiResponse.json();
        if (data.predictions && data.predictions[0]) {
          const prediction = data.predictions[0];
          // Handle base64 response
          if (prediction.bytesBase64Encoded) {
            imageUrl = `data:image/png;base64,${prediction.bytesBase64Encoded}`;
          } else if (prediction.mimeType && prediction.bytesBase64Encoded) {
            imageUrl = `data:${prediction.mimeType};base64,${prediction.bytesBase64Encoded}`;
          }
        }
      } catch (aiError) {
        console.warn('⚠️ AI Generation failed (falling back to mock):', aiError);
        // Fallback proceeds below
      }
    }

    // 2. Mock Fallback (if no key or AI failed)
    if (!imageUrl) {
      // Mock delay to simulate AI generation if we didn't already wait for the API
      if (!apiKey) await new Promise((resolve) => setTimeout(resolve, 3000));

      // Use a curated list of reliable, high-quality "dreamy" images from Unsplash
      const dreamImages = [
        'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&q=80&w=1200', // Starry night
        'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1200', // Moody abstract
        'https://images.unsplash.com/photo-1506318137071-a8e063b4bc09?auto=format&fit=crop&q=80&w=1200', // Foggy mountains
        'https://images.unsplash.com/photo-1464802686167-b939a67e06a1?auto=format&fit=crop&q=80&w=1200', // Galaxy
        'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1200', // Smoke/abstract
        'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=1200', // Nebula
        'https://images.unsplash.com/photo-1516339901601-2e1b62dc0f45?auto=format&fit=crop&q=80&w=1200', // Abstract particles
        'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80&w=1200', // Star field
      ];

      // Select a random image from our reliable list
      const selectedImage = dreamImages[Math.floor(Math.random() * dreamImages.length)];
      imageUrl = selectedImage;
      console.log('Using fallback mock image:', imageUrl);
    }

    return NextResponse.json({
      imageUrl,
      dreamText,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Dream generation error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

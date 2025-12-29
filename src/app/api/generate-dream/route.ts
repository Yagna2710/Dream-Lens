import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { dreamText } = await req.json();

    if (!dreamText) {
      return NextResponse.json({ error: 'Dream description is required' }, { status: 400 });
    }

    // Mock delay to simulate AI generation
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Generate a random high-quality image URL from Unsplash based on keywords in the dream text
    const keywords = dreamText.split(' ').slice(0, 3).join(',');
    const imageUrl = `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000000000)}?auto=format&fit=crop&q=80&w=1200&h=1200&dream=${encodeURIComponent(keywords)}`;
    
    // Actually, use a more reliable random Unsplash source for "dreamy" content
    const dreamyThemes = ['dreamy', 'surreal', 'ethereal', 'fantasy', 'abstract', 'nebula', 'galaxy', 'aurora'];
    const randomTheme = dreamyThemes[Math.floor(Math.random() * dreamyThemes.length)];
    const finalImageUrl = `https://source.unsplash.com/featured/1200x1200?${randomTheme},${encodeURIComponent(keywords)}`;

    // Note: source.unsplash.com is deprecated, using specific Unsplash image IDs or search
    const placeholderImages = [
      'https://images.unsplash.com/photo-1464802686167-b939a67e06a1?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1506318137071-a8e063b4bc09?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1200',
    ];
    const selectedImage = placeholderImages[Math.floor(Math.random() * placeholderImages.length)];

    return NextResponse.json({
      imageUrl: selectedImage,
      dreamText,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

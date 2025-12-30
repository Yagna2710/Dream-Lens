'use client';

import { useState } from 'react';
import { Sparkles, Send, Github, Code, Layout } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import DreamCanvas from '@/components/DreamCanvas';
import DreamLoader from '@/components/DreamLoader';
import DreamGallery from '@/components/DreamGallery';

// GitHub Clone Sections
import Header from '@/components/sections/header';
import RepoMeta from '@/components/sections/repo-meta';
import RepoNavigation from '@/components/sections/repo-navigation';
import FileExplorer from '@/components/sections/file-explorer';
import Sidebar from '@/components/sections/sidebar';
import ReadmeViewer from '@/components/sections/readme-viewer';
import Footer from '@/components/sections/footer';

interface DreamArtwork {
  id: string;
  imageUrl: string;
  dreamText: string;
  timestamp: string;
}

export default function Home() {
  const [view, setView] = useState<'app' | 'repo'>('app');
  const [dreamText, setDreamText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [artworks, setArtworks] = useState<DreamArtwork[]>([]);

  const handleGenerateDream = async () => {
    if (!dreamText.trim()) {
      setError('Please describe your dream');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/generate-dream', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ dreamText }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate dream painting');
      }

      console.log('API Response:', data);

      const newArtwork: DreamArtwork = {
        id: Date.now().toString(),
        imageUrl: data.imageUrl,
        dreamText: data.dreamText,
        timestamp: data.timestamp,
      };

      console.log('New artwork created:', newArtwork);

      setArtworks([newArtwork, ...artworks]);
      setDreamText('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  if (view === 'repo') {
    return (
      <div className="min-h-screen bg-white text-[#1f2328] font-sans">
        <Header />
        <RepoMeta />

        <main className="container mx-auto py-6 flex flex-col md:flex-row gap-8">
          <div className="flex-grow order-2 md:order-1">
            <FileExplorer />
            <ReadmeViewer />
          </div>
          <div className="order-1 md:order-2">
            <Sidebar />
          </div>
        </main>

        <Footer />

        {/* View Switcher Toggle */}
        <div className="fixed bottom-6 right-6 z-50">
          <Button
            onClick={() => setView('app')}
            className="rounded-full shadow-2xl bg-[#24292f] hover:bg-[#1a1e22] text-white gap-2 px-6 py-6"
            size="lg"
          >
            <Layout className="h-5 w-5" />
            Launch DreamLens App
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen dream-gradient relative overflow-hidden font-sans">
      <DreamCanvas />

      {/* View Switcher Toggle */}
      <div className="absolute top-6 right-6 z-50 flex gap-2">
        <Button
          variant="outline"
          onClick={() => setView('repo')}
          className="rounded-full bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20 gap-2"
        >
          <Github className="h-4 w-4" />
          View Repo Clone
        </Button>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 md:py-20">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="h-10 w-10 text-white animate-pulse" />
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white title-font tracking-tight">
              DreamLens
            </h1>
            <Sparkles className="h-10 w-10 text-white animate-pulse" />
          </div>
          <p className="text-xl md:text-2xl text-white/90 font-light max-w-2xl mx-auto">
            Transform your dreams into stunning visual art
          </p>
          <div className="h-1 w-24 bg-white/30 mx-auto rounded-full mt-6" />
        </div>

        {/* Dream Input Card */}
        <Card className="max-w-3xl mx-auto p-6 md:p-8 bg-white/10 backdrop-blur-2xl border-white/20 ethereal-glow mb-16 rounded-3xl">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-white">
              <Code className="h-5 w-5 opacity-70" />
              <label htmlFor="dream-input" className="font-medium text-lg">
                Describe your dream
              </label>
            </div>
            <Textarea
              id="dream-input"
              value={dreamText}
              onChange={(e) => setDreamText(e.target.value)}
              placeholder="Last night, I dreamed I was floating through a garden of crystalline flowers, where butterflies made of light danced around glowing trees..."
              className="min-h-[180px] bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:bg-white/20 focus:border-white/50 transition-all resize-none text-lg rounded-2xl p-4 md:p-6"
              disabled={loading}
            />
            {error && (
              <p className="text-red-200 text-sm bg-red-500/30 px-4 py-3 rounded-xl border border-red-500/20">
                {error}
              </p>
            )}
            <Button
              onClick={handleGenerateDream}
              disabled={loading || !dreamText.trim()}
              className="w-full bg-white text-purple-700 hover:bg-white/90 font-bold py-8 text-xl shadow-2xl hover:shadow-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl group"
              size="lg"
            >
              {loading ? (
                <>
                  <div className="h-5 w-5 border-2 border-purple-700 border-t-transparent rounded-full animate-spin mr-2" />
                  Painting your imagination...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  Paint My Dream
                </>
              )}
            </Button>
          </div>
        </Card>

        {/* Loading State */}
        {loading && (
          <div className="max-w-md mx-auto mb-16">
            <Card className="bg-white/10 backdrop-blur-xl border-white/20 rounded-3xl overflow-hidden">
              <DreamLoader />
            </Card>
          </div>
        )}

        {/* Gallery */}
        <div className="mt-12">
          <DreamGallery artworks={artworks} />
        </div>

        {/* Footer info */}
        <div className="text-center mt-20 text-white/50 text-sm">
          <p>Powered by DreamLens AI Art Engine</p>
          <p className="mt-2">© 2025 DreamLens Project</p>
        </div>
      </div>
    </div>
  );
}

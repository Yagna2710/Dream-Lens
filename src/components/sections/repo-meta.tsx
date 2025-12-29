import React from 'react';
import { Bell, GitFork, Star, ChevronDown, BookOpen } from 'lucide-react';

/**
 * RepoMeta Component
 * 
 * Clones the GitHub repository header section with breadcrumbs, visibility badge,
 * and action buttons (Notifications, Fork, Star).
 * 
 * Path: src/components/sections/repo-meta.tsx
 */

const RepoMeta = () => {
  return (
    <div className="bg-[#f6f8fa] border-b border-[#d0d7de] pt-4 pb-0">
      <div className="container mx-auto px-4 md:px-8 max-w-[1280px]">
        <div className="flex flex-wrap items-start justify-between gap-y-4 mb-4">
          {/* Left Side: Breadcrumbs and Visibility Badge */}
          <div className="flex items-center flex-wrap gap-2 text-[20px] leading-[30px]">
            {/* Repo Icon (Book/Repo icon substitute) */}
            <BookOpen className="w-4 h-4 text-[#636c76] mr-1" />
            
            <nav className="flex items-center" aria-label="Breadcrumb">
              <a 
                href="/Yagna2710" 
                className="text-[#0969da] hover:underline font-normal"
              >
                Yagna2710
              </a>
              <span className="mx-1 text-[#636c76]">/</span>
              <a 
                href="/Yagna2710/DreamLens" 
                className="text-[#0969da] hover:underline font-semibold"
              >
                DreamLens
              </a>
            </nav>

            <span className="ml-2 px-2 py-0 text-[12px] font-medium leading-[18px] text-[#636c76] border border-[#d0d7de] rounded-full">
              Public
            </span>
          </div>

          {/* Right Side: Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Notifications Button */}
            <div className="flex">
              <button className="flex items-center gap-1.5 px-3 py-1 bg-[#f6f8fa] hover:bg-[#f3f4f6] text-[12px] font-medium text-[#1f2328] border border-[#d0d7de] rounded-md shadow-sm transition-colors">
                <Bell className="w-4 h-4 text-[#636c76]" />
                <span>Notifications</span>
              </button>
            </div>

            {/* Fork Button */}
            <div className="flex items-center shadow-sm rounded-md overflow-hidden">
              <button className="flex items-center gap-1.5 px-3 py-1 bg-[#f6f8fa] hover:bg-[#f3f4f6] text-[12px] font-medium text-[#1f2328] border border-[#d0d7de] border-r-0 rounded-l-md transition-colors">
                <GitFork className="w-4 h-4 text-[#636c76]" />
                <span>Fork</span>
                <span className="ml-1 px-1.5 py-0.5 bg-[#eff1f3] text-[#1f2328] rounded-full text-[12px]">0</span>
              </button>
              <button className="px-2 py-1 bg-[#f6f8fa] hover:bg-[#f3f4f6] border border-[#d0d7de] rounded-r-md transition-colors">
                <ChevronDown className="w-3 h-3 text-[#636c76]" />
              </button>
            </div>

            {/* Star Button */}
            <div className="flex items-center shadow-sm rounded-md overflow-hidden">
              <button className="flex items-center gap-1.5 px-3 py-1 bg-[#f6f8fa] hover:bg-[#f3f4f6] text-[12px] font-medium text-[#1f2328] border border-[#d0d7de] border-r-0 rounded-l-md transition-colors">
                <Star className="w-4 h-4 text-[#636c76]" />
                <span>Star</span>
                <span className="ml-1 px-1.5 py-0.5 bg-[#eff1f3] text-[#1f2328] rounded-full text-[12px]">0</span>
              </button>
              <button className="px-2 py-1 bg-[#f6f8fa] hover:bg-[#f3f4f6] border border-[#d0d7de] rounded-r-md transition-colors">
                <ChevronDown className="w-3 h-3 text-[#636c76]" />
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs (Simulated context) */}
        <nav className="flex gap-2 -mb-[1px] overflow-x-auto" aria-label="Repository">
          <a 
            href="#" 
            className="flex items-center gap-2 px-4 py-2 text-[14px] font-semibold text-[#1f2328] border-b-2 border-[#fd8c73]"
          >
            <span className="flex items-center justify-center w-4 h-4">
               {/* Code Icon Placeholders */}
               <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="m11.28 3.22 4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L13.94 8l-3.72-3.72a.75.75 0 0 1 1.06-1.06ZM4.72 3.22a.75.75 0 0 1 1.06 1.06L2.06 8l3.72 3.72a.75.75 0 1 1-1.06 1.06L.47 8.53a.75.75 0 0 1 0-1.06l4.25-4.25Z"></path></svg>
            </span>
            Code
          </a>
          {['Issues', 'Pull requests', 'Actions', 'Projects', 'Security', 'Insights'].map((tab) => (
            <a 
              key={tab}
              href="#" 
              className="flex items-center gap-2 px-4 py-2 text-[14px] text-[#636c76] hover:bg-[#eff1f3] rounded-md transition-colors whitespace-nowrap"
            >
              {tab}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default RepoMeta;
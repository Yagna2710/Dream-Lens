import React from 'react';
import Image from 'next/image';
import { 
  GitBranch, 
  Search, 
  ChevronDown, 
  History, 
  File, 
  FolderIcon, 
  Code,
  Check
} from 'lucide-react';

const FileExplorer = () => {
  const files = [
    { name: 'public', type: 'folder', message: 'feat: Initial commit for Dream to Art Generator application', time: '2 months ago' },
    { name: 'src', type: 'folder', message: 'feat: integrate dream generation API and display in gallery', time: '2 months ago' },
    { name: '.env.local', type: 'file', message: 'feat: Initial commit for Dream to Art Generator application', time: '2 months ago' },
    { name: '.gitignore', type: 'file', message: 'feat: Initial commit for Dream to Art Generator application', time: '2 months ago' },
    { name: 'README.md', type: 'file', message: 'Update README to remove browser instruction', time: '2 months ago' },
    { name: 'bun.lock', type: 'file', message: 'feat: Initial commit for Dream to Art Generator application', time: '2 months ago' },
    { name: 'components.json', type: 'file', message: 'feat: Initial commit for Dream to Art Generator application', time: '2 months ago' },
    { name: 'eslint.config.mjs', type: 'file', message: 'feat: Initial commit for Dream to Art Generator application', time: '2 months ago' },
    { name: 'next-env.d.ts', type: 'file', message: 'feat: Initial commit for Dream to Art Generator application', time: '2 months ago' },
    { name: 'next.config.ts', type: 'file', message: 'feat: Initial commit for Dream to Art Generator application', time: '2 months ago' },
    { name: 'package-lock.json', type: 'file', message: 'feat: Initial commit for Dream to Art Generator application', time: '2 months ago' },
    { name: 'package.json', type: 'file', message: 'feat: Initial commit for Dream to Art Generator application', time: '2 months ago' },
    { name: 'postcss.config.mjs', type: 'file', message: 'feat: Initial commit for Dream to Art Generator application', time: '2 months ago' },
    { name: 'tsconfig.json', type: 'file', message: 'feat: Initial commit for Dream to Art Generator application', time: '2 months ago' },
  ];

  return (
    <div className="w-full">
      {/* File Navigation Controls */}
      <div className="flex flex-wrap items-center justify-between mb-4 gap-2">
        <div className="flex items-center gap-2">
          {/* Branch Selector */}
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f6f8fa] border border-[#d0d7de] rounded-[6px] hover:bg-[#f3f4f6] transition-colors text-[14px] font-semibold text-[#1f2328]">
            <GitBranch size={16} className="text-[#636c76]" />
            <span>main</span>
            <ChevronDown size={14} className="text-[#636c76]" />
          </button>

          {/* Branch/Tag Info */}
          <div className="hidden sm:flex items-center gap-4 ml-2 text-[14px] text-[#1f2328]">
            <a href="#" className="flex items-center gap-1 hover:text-[#0969da] font-semibold">
              <span className="text-[#1f2328]">1</span>
              <span className="text-[#636c76] font-normal">Branch</span>
            </a>
            <a href="#" className="flex items-center gap-1 hover:text-[#0969da] font-semibold">
              <span className="text-[#1f2328]">0</span>
              <span className="text-[#636c76] font-normal">Tags</span>
            </a>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-grow sm:flex-grow-0">
          {/* Search Input / Go to file */}
          <div className="relative flex-grow min-w-[150px] sm:min-w-[240px]">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#636c76]">
              <Search size={16} />
            </span>
            <input 
              type="text" 
              placeholder="Go to file" 
              className="w-full pl-9 pr-3 py-1.5 bg-[#ffffff] border border-[#d0d7de] rounded-[6px] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#0969da] focus:border-transparent placeholder:text-[#636c76]"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#636c76] border border-[#d0d7de] rounded px-1.5 py-0.5 text-[11px] leading-none pointer-events-none">
              /
            </span>
          </div>

          {/* Add file (Optional, matched to UI) */}
          <button className="hidden md:block px-3 py-1.5 bg-[#f6f8fa] border border-[#d0d7de] rounded-[6px] text-[14px] font-semibold text-[#1f2328] hover:bg-[#f3f4f6]">
            Add file
          </button>

          {/* Code Download Button */}
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1f883d] text-white border border-[rgba(31,35,40,0.15)] rounded-[6px] font-semibold text-[14px] hover:bg-[#1a7f37] shadow-[0_1px_0_rgba(27,31,36,0.1)]">
            <Code size={16} />
            <span>Code</span>
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* File Explorer Table */}
      <div className="border border-[#d0d7de] rounded-[6px] overflow-hidden">
        {/* Table Header / Latest Commit */}
        <div className="bg-[#f6f8fa] px-4 py-3 flex flex-wrap items-center justify-between border-bottom border-[#d0d7de] text-[14px]">
          <div className="flex items-center gap-3">
            <div className="relative w-6 h-6 rounded-full overflow-hidden bg-[#24292f]">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea231c85-a12f-4bd7-9e6a-319757d6fe2d-github-com/assets/images/images_2.png"
                alt="orchids-app[bot]"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-[#1f2328]">orchids-app[bot]</span>
              <span className="text-[#636c76] truncate max-w-[200px] sm:max-w-none">feat: integrate dream generation API and display in gallery</span>
              <span className="text-[#1f883d] ml-1"><Check size={14} strokeWidth={3} /></span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-[#636c76]">
            <span className="hidden sm:inline">b921318 · 2 months ago</span>
            <a href="#" className="flex items-center gap-1 font-semibold hover:text-[#0969da]">
              <History size={16} />
              <span>6 <span className="font-normal">Commits</span></span>
            </a>
          </div>
        </div>

        {/* File List */}
        <div className="divide-y divide-[#d0d7de]">
          {files.map((file, idx) => (
            <div 
              key={idx} 
              className="grid grid-cols-[auto_1fr_auto] sm:grid-cols-[200px_1fr_150px] items-center px-4 py-2 hover:bg-[#f6f8fa] group"
            >
              <div className="flex items-center gap-3">
                {file.type === 'folder' ? (
                  <FolderIcon size={16} className="text-[#54aeff] fill-[#54aeff]" />
                ) : (
                  <File size={16} className="text-[#636c76]" />
                )}
                <a href="#" className="text-[14px] text-[#1f2328] hover:text-[#0969da] hover:underline truncate">
                  {file.name}
                </a>
              </div>
              
              <div className="hidden sm:block text-[14px] text-[#636c76] truncate px-4">
                <a href="#" className="hover:text-[#0969da] hover:underline">
                  {file.message}
                </a>
              </div>

              <div className="text-[14px] text-[#636c76] text-right whitespace-nowrap">
                {file.time}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FileExplorer;
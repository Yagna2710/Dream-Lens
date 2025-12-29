import React from 'react';
import { Copy, ChevronDown, List } from 'lucide-react';

const ReadmeViewer = () => {
  return (
    <div className="mt-6 border border-[#d0d7de] rounded-md bg-white overflow-hidden">
      {/* README Header/Navigation */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#f6f8fa] border-bottom border-[#d0d7de]">
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-[#1f2328] hover:bg-[#ebecf0] rounded-md transition-colors">
            <List size={16} />
          </button>
          <span className="text-sm font-semibold text-[#1f2328]">README.md</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-[#1f2328] hover:bg-[#ebecf0] rounded-md transition-colors border border-[#d0d7de] bg-white shadow-sm">
            Menu <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Rendered Markdown Content */}
      <div className="p-8 md:p-11 text-[#1f2328] leading-relaxed">
        <div className="max-w-[100%] prose prose-slate">
          {/* Main Title - Extracted from content */}
          <h1 className="text-2xl font-semibold pb-2 mb-4 border-b border-[#d0d7de] mt-0">
            DreamLens
          </h1>
          
          <p className="mt-4 mb-4 text-base">
            This is a <a href="https://nextjs.org/" className="text-[#0969da] hover:underline">Next.js</a> project bootstrapped with <a href="https://github.com/vercel/next.js/tree/canary/packages/create-next-app" className="text-[#0969da] hover:underline">create-next-app</a>.
          </p>

          <h2 className="text-xl font-semibold pb-2 mb-4 border-b border-[#d0d7de] mt-8">
            Getting Started
          </h2>
          
          <p className="mb-4 text-base">First, run the development server:</p>

          <div className="relative group mb-4">
            <pre className="p-4 bg-[#f6f8fa] rounded-md overflow-x-auto font-mono text-sm leading-[1.45]">
              <code className="text-[#1f2328] bg-transparent p-0 border-0">
                {`npm run dev\n# or\nyarn dev\n# or\npnpm dev\n# or\nbun dev`}
              </code>
            </pre>
            <button className="absolute top-2 right-2 p-1.5 text-[#636c76] hover:text-[#0969da] border border-[#d0d7de] bg-white rounded-md shadow-sm transition-opacity opacity-0 group-hover:opacity-100">
              <Copy size={16} />
            </button>
          </div>

          <p className="mb-4 text-base">
            You can start editing the page by modifying <code className="bg-[#afb8c133] px-1.5 py-0.5 rounded-md text-[85%] font-mono">app/page.tsx</code>. The page auto-updates as you edit the file.
          </p>
          
          <p className="mb-4 text-base">
            This project uses <code className="bg-[#afb8c133] px-1.5 py-0.5 rounded-md text-[85%] font-mono">next/font</code> to automatically optimize and load <a href="https://vercel.com/font" className="text-[#0969da] hover:underline">Geist</a>, a new font family for Vercel.
          </p>

          <h2 className="text-xl font-semibold pb-2 mb-4 border-b border-[#d0d7de] mt-8">
            Learn More
          </h2>
          
          <p className="mb-4 text-base">To learn more about Next.js, take a look at the following resources:</p>
          
          <ul className="list-disc pl-6 mb-4 space-y-1.5">
            <li className="text-base text-[#1f2328]">
              <a href="https://nextjs.org/docs" className="text-[#0969da] hover:underline font-medium">Next.js Documentation</a> - learn about Next.js features and API.
            </li>
            <li className="text-base text-[#1f2328]">
              <a href="https://nextjs.org/learn" className="text-[#0969da] hover:underline font-medium">Learn Next.js</a> - an interactive Next.js tutorial.
            </li>
          </ul>

          <p className="mb-4 text-base">
            You can check out <a href="https://github.com/vercel/next.js" className="text-[#0969da] hover:underline font-medium">the Next.js GitHub repository</a> - your feedback and contributions are welcome!
          </p>

          <h2 className="text-xl font-semibold pb-2 mb-4 border-b border-[#d0d7de] mt-8">
            Deploy on Vercel
          </h2>
          
          <p className="mb-4 text-base">
            The easiest way to deploy your Next.js app is to use the <a href="https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme" className="text-[#0969da] hover:underline font-medium">Vercel Platform</a> from the creators of Next.js.
          </p>
          
          <p className="mb-4 text-base">
            Check out our <a href="https://nextjs.org/docs/app/building-your-application/deploying" className="text-[#0969da] hover:underline font-medium">Next.js deployment documentation</a> for more details.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReadmeViewer;
import React from 'react';
import { 
  BookOpen, 
  Activity, 
  Star, 
  Eye, 
  GitFork, 
  Tag, 
  Package, 
  Users 
} from 'lucide-react';
import Image from 'next/image';

const Sidebar = () => {
  return (
    <aside className="w-full md:w-[296px] flex flex-col gap-6 text-[#1f2328]">
      {/* About Section */}
      <section className="pb-6 border-b border-[#d0d7de]">
        <h2 className="text-base font-semibold mb-4 mt-0 border-none pb-0">About</h2>
        <p className="text-sm mb-4 leading-relaxed">DreamLens</p>
        
        <div className="flex flex-col gap-3">
          <a href="#" className="flex items-center gap-2 text-sm text-[#636c76] hover:text-[#0969da] no-underline">
            <BookOpen size={16} />
            <span className="text-[#1f2328]">Readme</span>
          </a>
          <a href="#" className="flex items-center gap-2 text-sm text-[#636c76] hover:text-[#0969da] no-underline">
            <Activity size={16} />
            <span className="text-[#1f2328]">Activity</span>
          </a>
          <a href="#" className="flex items-center gap-2 text-sm text-[#636c76] hover:text-[#0969da] no-underline">
            <Star size={16} />
            <span className="text-[#1f2328]"><strong>0</strong> stars</span>
          </a>
          <a href="#" className="flex items-center gap-2 text-sm text-[#636c76] hover:text-[#0969da] no-underline">
            <Eye size={16} />
            <span className="text-[#1f2328]"><strong>0</strong> watching</span>
          </a>
          <a href="#" className="flex items-center gap-2 text-sm text-[#636c76] hover:text-[#0969da] no-underline">
            <GitFork size={16} />
            <span className="text-[#1f2328]"><strong>0</strong> forks</span>
          </a>
        </div>
        
        <div className="mt-4">
          <a href="#" className="text-xs text-[#636c76] hover:text-[#0969da] no-underline">Report repository</a>
        </div>
      </section>

      {/* Releases Section */}
      <section className="pb-6 border-b border-[#d0d7de]">
        <h2 className="text-base font-semibold mb-2 mt-0 border-none pb-0 hover:text-[#0969da] cursor-pointer">
          Releases
        </h2>
        <p className="text-xs text-[#636c76]">No releases published</p>
      </section>

      {/* Packages Section */}
      <section className="pb-6 border-b border-[#d0d7de]">
        <h2 className="text-base font-semibold mb-2 mt-0 border-none pb-0 hover:text-[#0969da] cursor-pointer">
          Packages <span className="ml-1 px-1.5 py-0.5 bg-[#afb8c133] rounded-full text-[10px] text-[#636c76] font-medium">0</span>
        </h2>
        <p className="text-xs text-[#636c76]">No packages published</p>
      </section>

      {/* Contributors Section */}
      <section className="pb-6 border-b border-[#d0d7de]">
        <h2 className="text-base font-semibold mb-4 mt-0 border-none pb-0 hover:text-[#0969da] cursor-pointer">
          Contributors <span className="ml-1 px-1.5 py-0.5 bg-[#afb8c133] rounded-full text-[10px] text-[#636c76] font-medium">2</span>
        </h2>
        <ul className="list-none p-0 m-0 flex flex-col gap-3">
          <li className="flex items-center gap-2">
            <a href="#" className="flex items-center gap-2 group">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea231c85-a12f-4bd7-9e6a-319757d6fe2d-github-com/assets/images/images_3.png" 
                alt="orchids-app[bot]" 
                width={32} 
                height={32} 
                className="rounded-full"
              />
              <span className="text-sm font-semibold text-[#1f2328] group-hover:text-[#0969da]">orchids-app[bot]</span>
            </a>
          </li>
          <li className="flex items-center gap-2">
            <a href="#" className="flex items-center gap-2 group">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea231c85-a12f-4bd7-9e6a-319757d6fe2d-github-com/assets/images/images_1.png" 
                alt="Yagna2710" 
                width={32} 
                height={32} 
                className="rounded-full"
              />
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-[#1f2328] group-hover:text-[#0969da]">Yagna2710</span>
                <span className="text-xs text-[#636c76]">Yagnesh Rangaraju</span>
              </div>
            </a>
          </li>
        </ul>
      </section>

      {/* Languages Section */}
      <section>
        <h2 className="text-base font-semibold mb-4 mt-0 border-none pb-0">Languages</h2>
        <div className="h-2 w-full flex rounded-full overflow-hidden mb-4">
          <div style={{ width: '92.8%', backgroundColor: '#3178c6' }}></div>
          <div style={{ width: '5.3%', backgroundColor: '#f1e05a' }}></div>
          <div style={{ width: '1.9%', backgroundColor: '#563d7c' }}></div>
        </div>
        <ul className="list-none p-0 m-0 flex flex-wrap gap-x-4 gap-y-2">
          <li className="flex items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#3178c6' }}></span>
            <span className="font-semibold text-[#1f2328]">TypeScript</span>
            <span className="text-[#636c76]">92.8%</span>
          </li>
          <li className="flex items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#f1e05a' }}></span>
            <span className="font-semibold text-[#1f2328]">JavaScript</span>
            <span className="text-[#636c76]">5.3%</span>
          </li>
          <li className="flex items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#563d7c' }}></span>
            <span className="font-semibold text-[#1f2328]">CSS</span>
            <span className="text-[#636c76]">1.9%</span>
          </li>
        </ul>
      </section>
    </aside>
  );
};

export default Sidebar;
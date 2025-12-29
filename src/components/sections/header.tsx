import React from 'react';
import Link from 'next/link';
import { ChevronDown, Search, SlidersHorizontal, ChevronRight, ExternalLink } from 'lucide-react';

/**
 * Header Component
 * 
 * A pixel-perfect clone of the GitHub global marketing header.
 * Uses colors and typography from the provided design system.
 */
const Header = () => {
  return (
    <header 
      className="bg-[#24292f] text-white py-3 px-3 md:px-4 lg:px-5 flex items-center justify-between relative z-[100]"
      role="banner"
    >
      <div className="flex items-center flex-1">
        {/* Mobile Menu Toggle (Visible on lg:hidden) */}
        <button className="lg:hidden p-1 mr-3 text-white focus:outline-none" aria-label="Toggle navigation">
          <div className="w-6 h-0.5 bg-white rounded my-1"></div>
          <div className="w-6 h-0.5 bg-white rounded my-1"></div>
          <div className="w-6 h-0.5 bg-white rounded my-1"></div>
        </button>

        {/* GitHub Logo */}
        <Link href="/" aria-label="Homepage" className="mr-4 hover:opacity-70 transition-opacity">
          <svg height="32" width="32" viewBox="0 0 16 16" fill="currentColor" className="text-white">
            <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"></path>
          </svg>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-4 ml-2">
          <NavItem label="Platform" hasDropdown />
          <NavItem label="Solutions" hasDropdown />
          <NavItem label="Resources" hasDropdown />
          <NavItem label="Open Source" hasDropdown />
          <NavItem label="Enterprise" hasDropdown />
          <Link href="/pricing" className="text-[14px] font-semibold text-white/85 hover:text-white transition-colors">
            Pricing
          </Link>
        </nav>
      </div>

      {/* Search and Auth (Right side) */}
      <div className="flex items-center gap-3">
        {/* Search Bar */}
        <div className="hidden lg:flex items-center bg-white/10 border border-white/20 rounded-md px-2 py-[5px] min-w-[240px] focus-within:bg-white focus-within:text-black group transition-all">
          <Search size={16} className="text-white/50 group-focus-within:text-black/50" />
          <input 
            type="text" 
            placeholder="Search or jump to..." 
            className="bg-transparent border-none outline-none text-[13px] px-2 w-full text-white placeholder-white/50 focus:text-black focus:placeholder-black/50"
          />
          <span className="text-[11px] border border-white/30 rounded px-1.5 py-0.5 text-white/50 group-focus-within:border-black/30 group-focus-within:text-black/50">/</span>
        </div>

        {/* Global Action Icons (Mobile mainly) */}
        <div className="flex items-center gap-1">
          <Link href="/login" className="text-[14px] font-semibold px-2 py-1 text-white hover:text-white/70 transition-colors lg:block">
            Sign in
          </Link>
          <Link 
            href="/signup" 
            className="text-[14px] font-semibold px-3 py-1.5 border border-white/30 rounded-md hover:border-white transition-colors"
          >
            Sign up
          </Link>
          
          <button className="p-2 ml-1 lg:hidden text-white/85">
            <SlidersHorizontal size={18} />
          </button>
        </div>
      </div>
    </header>
  );
};

/**
 * Dropdown Navigation Item
 */
const NavItem = ({ label, hasDropdown = false }: { label: string; hasDropdown?: boolean }) => {
  return (
    <div className="relative group cursor-pointer py-2">
      <button className="flex items-center gap-1 text-[14px] font-semibold text-white/85 group-hover:text-white transition-colors">
        {label}
        {hasDropdown && <ChevronDown size={14} className="text-white/50 group-hover:text-white mt-0.5" />}
      </button>

      {/* Megamenu Dropdown Placeholder Style (Hover Reveal) */}
      <div className="absolute left-0 top-full mt-1 w-[320px] bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border border-[#d0d7de] text-[#1f2328] z-[120] overflow-hidden">
        <div className="p-4">
          <div className="text-[12px] font-semibold text-[#636c76] mb-3 uppercase tracking-wide">
            {label} Features
          </div>
          <ul className="space-y-4">
            <DropdownLink 
              title="GitHub Copilot" 
              subtitle="Write better code with AI" 
              icon={<CopilotIcon />}
            />
            <DropdownLink 
              title="Actions" 
              subtitle="Automate any workflow" 
              icon={<WorkflowIcon />}
            />
            <DropdownLink 
              title="Codespaces" 
              subtitle="Instant dev environments" 
              icon={<CodespacesIcon />}
            />
          </ul>
        </div>
        <div className="bg-[#f6f8fa] p-4 border-t border-[#d0d7de]">
          <Link href="/features" className="flex items-center justify-between text-[14px] font-semibold text-[#1f2328] hover:text-[#0969da]">
            View all features
            <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};

const DropdownLink = ({ title, subtitle, icon }: { title: string; subtitle: string; icon: React.ReactNode }) => (
  <li className="flex gap-3 group/link">
    <div className="mt-1 text-[#636c76] group-hover/link:text-[#0969da]">{icon}</div>
    <div>
      <div className="text-[14px] font-semibold group-hover/link:text-[#0969da] flex items-center gap-1">
        {title}
        {title === "MCP Registry" && <span className="bg-[#dafbe1] text-[#1a7f37] text-[10px] px-1.5 rounded-full border border-[#1a7f37]/20">New</span>}
      </div>
      <div className="text-[12px] text-[#636c76]">{subtitle}</div>
    </div>
  </li>
);

// Fallback Icons
const CopilotIcon = () => (
  <svg height="24" width="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2Zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8Z"></path>
    <circle cx="9" cy="12" r="1.5"></circle>
    <circle cx="15" cy="12" r="1.5"></circle>
  </svg>
);

const WorkflowIcon = () => (
  <svg height="24" width="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M4 4h4v4H4V4Zm6 4h4v4h-4V8Zm6 4h4v4h-4v-4Zm-6 6h4v4h-4v-4Z"></path>
  </svg>
);

const CodespacesIcon = () => (
  <svg height="24" width="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 13h18y-2v2h-14v-2ZM12 4L4 8v10h16V8l-8-4Z"></path>
  </svg>
);

export default Header;
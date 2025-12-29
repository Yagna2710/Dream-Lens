import React from 'react';
import {
  Code,
  CircleDot,
  GitPullRequest,
  PlayCircle,
  Layout,
  Shield,
  BarChart2,
} from 'lucide-react';

const RepoNavigation = () => {
  const tabs = [
    {
      label: 'Code',
      icon: <Code size={16} className="mr-2" />,
      active: true,
      href: '#',
    },
    {
      label: 'Issues',
      icon: <CircleDot size={16} className="mr-2" />,
      active: false,
      href: '#',
      count: 0,
    },
    {
      label: 'Pull requests',
      icon: <GitPullRequest size={16} className="mr-2" />,
      active: false,
      href: '#',
      count: 0,
    },
    {
      label: 'Actions',
      icon: <PlayCircle size={16} className="mr-2" />,
      active: false,
      href: '#',
    },
    {
      label: 'Projects',
      icon: <Layout size={16} className="mr-2" />,
      active: false,
      href: '#',
    },
    {
      label: 'Security',
      icon: <Shield size={16} className="mr-2" />,
      active: false,
      href: '#',
    },
    {
      label: 'Insights',
      icon: <BarChart2 size={16} className="mr-2" />,
      active: false,
      href: '#',
    },
  ];

  return (
    <nav
      className="bg-[#f6f8fa] border-b border-[#d0d7de] pt-2 mb-6"
      aria-label="Repository"
    >
      <div className="container px-4 md:px-8 max-w-[1280px] mx-auto flex items-end">
        <ul className="flex list-none m-0 p-0 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <li key={tab.label} className="flex flex-shrink-0">
              <a
                href={tab.href}
                className={`
                  relative flex items-center px-4 py-[7px] text-sm leading-[20px] transition-colors
                  hover:bg-[#d0d7de33] hover:no-underline rounded-md mb-2 mx-1
                  ${
                    tab.active
                      ? 'text-[#1f2328] font-semibold'
                      : 'text-[#636c76] font-normal'
                  }
                `}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span className="ml-[6px] px-[6px] py-[1px] text-[12px] font-medium leading-[18px] text-[#1f2328] bg-[#d0d7de33] rounded-[20px]">
                    {tab.count}
                  </span>
                )}
                {tab.active && (
                  <div className="absolute left-0 right-0 bottom-[-9px] h-[2px] bg-[#fd8c73]" />
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default RepoNavigation;
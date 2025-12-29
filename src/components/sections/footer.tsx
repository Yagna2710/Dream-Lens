import React from 'react';
import Image from 'next/image';

/**
 * Static Footer component for GitHub clone.
 * Replicates the exact layout, typography, and spacing of the GitHub footer.
 */
export default function Footer() {
  const footerLinks = [
    { label: 'Terms', href: 'https://docs.github.com/site-policy/github-terms-of-service' },
    { label: 'Privacy', href: 'https://docs.github.com/site-policy/privacy-policy/github-general-privacy-statement' },
    { label: 'Security', href: 'https://github.com/security' },
    { label: 'Status', href: 'https://www.githubstatus.com/' },
    { label: 'Docs', href: 'https://docs.github.com' },
    { label: 'Contact', href: 'https://support.github.com?tags=dotcom-footer' },
    { label: 'Manage cookies', href: '#' },
    { label: 'Do not share my personal information', href: '#' },
  ];

  return (
    <footer 
      role="contentinfo" 
      className="container mx-auto mt-10 pt-10 pb-2 border-t border-[#d0d7de] flex flex-col md:flex-row items-center md:items-start text-[12px] leading-[1.5] text-[#636c76]"
      style={{ 
        maxWidth: '1280px', 
        paddingLeft: '32px', 
        paddingRight: '32px',
        fontFamily: 'var(--font-sans)'
      }}
    >
      <div className="flex flex-col md:flex-row items-center w-full">
        {/* Left Section: Logo and Copyright */}
        <div className="flex items-center mb-2 md:mb-0 mr-0 md:mr-6 order-1">
          <a 
            href="https://github.com" 
            aria-label="Homepage" 
            className="color-fg-inherit hover:text-[#0969da] transition-colors"
          >
            <svg 
              height="24" 
              viewBox="0 0 16 16" 
              version="1.1" 
              width="24" 
              aria-hidden="true" 
              className="fill-current"
            >
              <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"></path>
            </svg>
          </a>
          <span className="ml-2">
            &copy; 2025 GitHub, Inc.
          </span>
        </div>

        {/* Links Section */}
        <nav className="flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-1 order-2">
          {footerLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="hover:text-[#0969da] hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Hidden Community Link as per GitHub structure if needed, or additional items */}
      <div className="flex items-center mt-2 md:mt-0 flex-shrink-0">
        {/* Potentially social icons or other specific GitHub footer elements could go here */}
      </div>
    </footer>
  );
}
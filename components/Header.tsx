'use client';

import Link from 'next/link';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { BookOpenIcon, PencilSquareIcon, HomeIcon, BookmarkIcon } from '@heroicons/react/24/solid';

interface HeaderProps {
  variant?: 'default' | 'minimal' | 'dashboard';
}

export function Header({ variant = 'default' }: HeaderProps) {
  return (
    <header className="border-b border-gray-800 bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 group">
              <BookOpenIcon className="h-8 w-8 text-primary group-hover:text-accent transition-colors duration-base" />
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                EthosScrolls
              </span>
            </Link>
            
            {variant !== 'minimal' && (
              <nav className="hidden md:flex items-center gap-6">
                <Link 
                  href="/" 
                  className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors duration-base"
                >
                  <HomeIcon className="h-5 w-5" />
                  <span>Home</span>
                </Link>
                <Link 
                  href="/articles" 
                  className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors duration-base"
                >
                  <BookOpenIcon className="h-5 w-5" />
                  <span>Articles</span>
                </Link>
                <Link 
                  href="/publish" 
                  className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors duration-base"
                >
                  <PencilSquareIcon className="h-5 w-5" />
                  <span>Publish</span>
                </Link>
                <Link 
                  href="/library" 
                  className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors duration-base"
                >
                  <BookmarkIcon className="h-5 w-5" />
                  <span>Library</span>
                </Link>
              </nav>
            )}
          </div>
          
          <ConnectButton />
        </div>
      </div>
    </header>
  );
}

'use client';

import Link from 'next/link';
import { SparklesIcon, ShieldCheckIcon, BoltIcon } from '@heroicons/react/24/solid';

export function Hero() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-pulse">
            Decentralized Content Monetization
          </h1>
          
          <p className="text-xl text-gray-400 mb-8 leading-relaxed">
            Empower writers to earn fair compensation. Enable readers to access premium content 
            through transparent micro-transactions on Binance Smart Chain.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link 
              href="/articles"
              className="px-8 py-4 bg-primary text-bg font-semibold rounded-lg hover:bg-accent transition-all duration-base shadow-button hover:shadow-xl hover:scale-105"
            >
              Explore Articles
            </Link>
            <Link 
              href="/publish"
              className="px-8 py-4 bg-surface border border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-bg transition-all duration-base"
            >
              Start Publishing
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface/50 backdrop-blur-sm border border-gray-800 rounded-lg p-6 hover:border-primary/50 transition-all duration-base">
              <SparklesIcon className="h-12 w-12 text-primary mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Instant Royalties</h3>
              <p className="text-sm text-gray-400">
                Authors receive immediate, transparent compensation directly to their wallet
              </p>
            </div>
            
            <div className="bg-surface/50 backdrop-blur-sm border border-gray-800 rounded-lg p-6 hover:border-primary/50 transition-all duration-base">
              <ShieldCheckIcon className="h-12 w-12 text-primary mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Secure Content Gating</h3>
              <p className="text-sm text-gray-400">
                Smart contracts ensure only paying readers access premium content
              </p>
            </div>
            
            <div className="bg-surface/50 backdrop-blur-sm border border-gray-800 rounded-lg p-6 hover:border-primary/50 transition-all duration-base">
              <BoltIcon className="h-12 w-12 text-primary mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Ultra-Low Fees</h3>
              <p className="text-sm text-gray-400">
                BSC's efficient blockchain enables economically viable micro-payments
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

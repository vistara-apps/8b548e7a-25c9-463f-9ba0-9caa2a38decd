import Link from 'next/link';
import { BookOpenIcon } from '@heroicons/react/24/solid';

export function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-surface mt-auto">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <BookOpenIcon className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">EthosScrolls</span>
            </div>
            <p className="text-gray-400 text-sm max-w-md">
              Decentralized content monetization on BSC. Empowering writers to earn fair compensation 
              and readers to access premium content through transparent micro-transactions.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Platform</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/articles" className="hover:text-primary transition-colors">Browse Articles</Link></li>
              <li><Link href="/publish" className="hover:text-primary transition-colors">Publish</Link></li>
              <li><Link href="/dashboard" className="hover:text-primary transition-colors">Dashboard</Link></li>
              <li><Link href="/library" className="hover:text-primary transition-colors">My Library</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="https://docs.bnbchain.org" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">BSC Docs</a></li>
              <li><a href="https://bscscan.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">BSCScan</a></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Help Center</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 EthosScrolls. Built on Binance Smart Chain.</p>
        </div>
      </div>
    </footer>
  );
}

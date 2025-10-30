'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { 
  DocumentTextIcon, 
  CurrencyDollarIcon, 
  EyeIcon, 
  ChartBarIcon,
  ArrowDownTrayIcon 
} from '@heroicons/react/24/solid';
import { ArticleCard } from './ArticleCard';

const MOCK_STATS = {
  totalArticles: 12,
  totalEarnings: '0.0456',
  totalReads: 8934,
  availableBalance: '0.0234',
};

const MOCK_AUTHOR_ARTICLES = [
  {
    id: '1',
    title: 'The Future of Decentralized Publishing',
    description: 'Exploring how blockchain technology is revolutionizing content creation.',
    author: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    authorName: 'You',
    price: '0.001',
    category: 'Technology',
    isPremium: true,
    reads: 1234,
  },
  {
    id: '4',
    title: 'NFT Marketplace Development Guide',
    description: 'Build your own NFT marketplace on BSC with this step-by-step tutorial.',
    author: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    authorName: 'You',
    price: '0.0025',
    category: 'Development',
    isPremium: true,
    reads: 567,
  },
];

export function AuthorDashboard() {
  const { address } = useAccount();
  const [isWithdrawing, setIsWithdrawing] = useState(false);

  const handleWithdraw = async () => {
    setIsWithdrawing(true);
    // Simulate withdrawal
    setTimeout(() => {
      setIsWithdrawing(false);
    }, 2000);
  };

  if (!address) {
    return (
      <div className="max-w-7xl mx-auto py-12 px-6">
        <div className="bg-surface border border-gray-800 rounded-lg p-12 text-center">
          <p className="text-gray-400">Please connect your wallet to view your dashboard</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-12 px-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Author Dashboard</h1>
        <p className="text-gray-400">Manage your articles and track your earnings</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-surface border border-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Total Articles</span>
            <DocumentTextIcon className="h-5 w-5 text-primary" />
          </div>
          <p className="text-3xl font-bold">{MOCK_STATS.totalArticles}</p>
        </div>
        
        <div className="bg-surface border border-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Total Earnings</span>
            <CurrencyDollarIcon className="h-5 w-5 text-primary" />
          </div>
          <p className="text-3xl font-bold">{MOCK_STATS.totalEarnings} BNB</p>
        </div>
        
        <div className="bg-surface border border-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Total Reads</span>
            <EyeIcon className="h-5 w-5 text-primary" />
          </div>
          <p className="text-3xl font-bold">{MOCK_STATS.totalReads.toLocaleString()}</p>
        </div>
        
        <div className="bg-surface border border-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Available Balance</span>
            <ChartBarIcon className="h-5 w-5 text-primary" />
          </div>
          <p className="text-3xl font-bold mb-3">{MOCK_STATS.availableBalance} BNB</p>
          <button
            onClick={handleWithdraw}
            disabled={isWithdrawing}
            className="w-full px-4 py-2 bg-primary text-bg text-sm font-semibold rounded-lg hover:bg-accent transition-all duration-base disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <ArrowDownTrayIcon className="h-4 w-4" />
            {isWithdrawing ? 'Withdrawing...' : 'Withdraw'}
          </button>
        </div>
      </div>
      
      <div>
        <h2 className="text-2xl font-bold mb-6">Your Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_AUTHOR_ARTICLES.map((article) => (
            <ArticleCard key={article.id} article={article} variant="editable" />
          ))}
        </div>
      </div>
    </div>
  );
}

'use client';

import { useAccount } from 'wagmi';
import { ArticleCard } from './ArticleCard';
import { BookmarkIcon } from '@heroicons/react/24/solid';

const MOCK_PURCHASED_ARTICLES = [
  {
    id: '2',
    title: 'Smart Contract Security Best Practices',
    description: 'A comprehensive guide to writing secure and efficient smart contracts on BSC.',
    author: '0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199',
    authorName: 'Bob Martinez',
    price: '0.002',
    category: 'Development',
    isPremium: true,
    reads: 892,
  },
  {
    id: '3',
    title: 'DeFi Strategies for 2024',
    description: 'Navigate the evolving DeFi landscape with proven strategies and risk management.',
    author: '0xdD2FD4581271e230360230F9337D5c0430Bf44C0',
    authorName: 'Carol Singh',
    price: '0.0015',
    category: 'Finance',
    isPremium: true,
    reads: 2156,
  },
];

export function MyLibrary() {
  const { address } = useAccount();

  if (!address) {
    return (
      <div className="bg-surface border border-gray-800 rounded-lg p-12 text-center">
        <BookmarkIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
        <p className="text-gray-400">Please connect your wallet to view your library</p>
      </div>
    );
  }

  if (MOCK_PURCHASED_ARTICLES.length === 0) {
    return (
      <div className="bg-surface border border-gray-800 rounded-lg p-12 text-center">
        <BookmarkIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
        <p className="text-gray-400 mb-4">Your library is empty</p>
        <p className="text-sm text-gray-500">Purchase articles to add them to your library</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {MOCK_PURCHASED_ARTICLES.map((article) => (
        <ArticleCard key={article.id} article={article} variant="read-only" />
      ))}
    </div>
  );
}

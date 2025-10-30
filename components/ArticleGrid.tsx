'use client';

import { useState } from 'react';
import { ArticleCard } from './ArticleCard';
import { MagnifyingGlassIcon } from '@heroicons/react/24/solid';

const MOCK_ARTICLES = [
  {
    id: '1',
    title: 'The Future of Decentralized Publishing',
    description: 'Exploring how blockchain technology is revolutionizing content creation and monetization.',
    author: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    authorName: 'Alice Chen',
    price: '0.001',
    category: 'Technology',
    isPremium: true,
    reads: 1234,
  },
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
  {
    id: '4',
    title: 'NFT Marketplace Development Guide',
    description: 'Build your own NFT marketplace on BSC with this step-by-step tutorial.',
    author: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    authorName: 'Alice Chen',
    price: '0.0025',
    category: 'Development',
    isPremium: true,
    reads: 567,
  },
  {
    id: '5',
    title: 'Tokenomics 101: Designing Sustainable Models',
    description: 'Learn the fundamentals of creating balanced and sustainable token economies.',
    author: '0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199',
    authorName: 'Bob Martinez',
    price: '0.001',
    category: 'Finance',
    isPremium: true,
    reads: 1890,
  },
  {
    id: '6',
    title: 'Web3 UX Design Principles',
    description: 'Creating intuitive user experiences for decentralized applications.',
    author: '0xdD2FD4581271e230360230F9337D5c0430Bf44C0',
    authorName: 'Carol Singh',
    price: '0.0012',
    category: 'Design',
    isPremium: true,
    reads: 743,
  },
];

const CATEGORIES = ['All', 'Technology', 'Development', 'Finance', 'Design'];

export function ArticleGrid() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredArticles = MOCK_ARTICLES.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="mb-8 space-y-4">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-surface border border-gray-800 rounded-lg focus:outline-none focus:border-primary transition-colors duration-base text-text-light"
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-base ${
                selectedCategory === category
                  ? 'bg-primary text-bg'
                  : 'bg-surface border border-gray-800 text-gray-400 hover:border-primary/50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.map((article) => (
          <ArticleCard key={article.id} article={article} variant="premium" />
        ))}
      </div>
      
      {filteredArticles.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">No articles found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}

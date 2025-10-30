'use client';

import { ArticleCard } from './ArticleCard';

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
];

export function FeaturedArticles() {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Featured Articles</h2>
        <p className="text-gray-400">Discover trending content from our community</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_ARTICLES.map((article) => (
          <ArticleCard key={article.id} article={article} variant="premium" />
        ))}
      </div>
    </section>
  );
}

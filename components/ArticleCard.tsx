'use client';

import Link from 'next/link';
import { ClockIcon, UserIcon, CurrencyDollarIcon, EyeIcon } from '@heroicons/react/24/solid';

interface Article {
  id: string;
  title: string;
  description: string;
  author: string;
  authorName: string;
  price: string;
  category: string;
  isPremium: boolean;
  reads: number;
}

interface ArticleCardProps {
  article: Article;
  variant?: 'premium' | 'read-only' | 'editable';
}

export function ArticleCard({ article, variant = 'premium' }: ArticleCardProps) {
  return (
    <Link href={`/articles/${article.id}`}>
      <div className="bg-surface border border-gray-800 rounded-lg p-6 hover:border-primary/50 transition-all duration-base hover:shadow-card group h-full flex flex-col">
        <div className="flex items-start justify-between mb-4">
          <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
            {article.category}
          </span>
          {article.isPremium && (
            <div className="flex items-center gap-1 text-accent text-sm font-semibold">
              <CurrencyDollarIcon className="h-4 w-4" />
              <span>{article.price} BNB</span>
            </div>
          )}
        </div>
        
        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-base line-clamp-2">
          {article.title}
        </h3>
        
        <p className="text-gray-400 text-sm mb-4 line-clamp-3 flex-1">
          {article.description}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-800">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <UserIcon className="h-4 w-4" />
            <span className="truncate max-w-[120px]">{article.authorName}</span>
          </div>
          
          <div className="flex items-center gap-1 text-sm text-gray-400">
            <EyeIcon className="h-4 w-4" />
            <span>{article.reads.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

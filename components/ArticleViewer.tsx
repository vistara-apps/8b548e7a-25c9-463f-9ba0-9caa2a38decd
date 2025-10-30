'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { UserIcon, ClockIcon, EyeIcon, LockClosedIcon } from '@heroicons/react/24/solid';
import { useB402Payment } from '@/hooks/useB402Payment';
import { TransactionStatus } from './TransactionStatus';

interface ArticleViewerProps {
  articleId: string;
}

const MOCK_ARTICLE = {
  id: '1',
  title: 'The Future of Decentralized Publishing',
  description: 'Exploring how blockchain technology is revolutionizing content creation and monetization.',
  author: '0xa23beff60ad1b91f35e91476475f9e3eba0897d7',
  authorName: 'Alice Chen',
  price: '0.001',
  category: 'Technology',
  publishDate: '2024-01-15',
  reads: 1234,
  content: `
    <h2>Introduction</h2>
    <p>The landscape of content creation and monetization is undergoing a revolutionary transformation, driven by blockchain technology and decentralized systems. This article explores how these innovations are reshaping the relationship between creators and their audiences.</p>
    
    <h2>The Problem with Traditional Publishing</h2>
    <p>Traditional publishing platforms have long controlled the narrative around content monetization. Creators face numerous challenges including delayed payments, opaque revenue sharing, and platform censorship. These centralized systems often take significant cuts of creator earnings while providing limited transparency.</p>
    
    <h2>Blockchain as a Solution</h2>
    <p>Blockchain technology offers a compelling alternative through smart contracts and decentralized storage. By removing intermediaries, creators can establish direct relationships with their readers while maintaining full control over their content and pricing.</p>
    
    <h2>Key Benefits</h2>
    <ul>
      <li>Instant, transparent payments directly to creator wallets</li>
      <li>Immutable proof of ownership and publication</li>
      <li>Censorship-resistant content distribution</li>
      <li>Programmable royalties and revenue sharing</li>
      <li>Global accessibility without geographic restrictions</li>
    </ul>
    
    <h2>The Role of BSC</h2>
    <p>Binance Smart Chain's low transaction fees and fast confirmation times make it ideal for micro-transactions. This enables economically viable pay-per-article models that would be impractical on higher-fee networks.</p>
    
    <h2>Looking Forward</h2>
    <p>As decentralized publishing platforms mature, we can expect to see increased adoption among creators seeking fair compensation and readers demanding transparent access to quality content. The future of publishing is decentralized, and it's already here.</p>
  `,
};

export function ArticleViewer({ articleId }: ArticleViewerProps) {
  const { address } = useAccount();
  const { pay } = useB402Payment();
  const [hasAccess, setHasAccess] = useState(false);
  const [txStatus, setTxStatus] = useState<'idle' | 'pending' | 'confirmed' | 'failed'>('idle');
  const [txHash, setTxHash] = useState<string>('');

  const handlePurchase = async () => {
    if (!address) return;
    
    try {
      setTxStatus('pending');
      const result = await pay({
        amount: MOCK_ARTICLE.price,
        recipientAddress: MOCK_ARTICLE.author,
      });
      setTxHash(result.txHash);
      setTxStatus('confirmed');
      setHasAccess(true);
    } catch (error) {
      console.error('Payment failed:', error);
      setTxStatus('failed');
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
            {MOCK_ARTICLE.category}
          </span>
        </div>
        
        <h1 className="text-4xl font-bold mb-4">{MOCK_ARTICLE.title}</h1>
        
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-6">
          <div className="flex items-center gap-2">
            <UserIcon className="h-4 w-4" />
            <span>{MOCK_ARTICLE.authorName}</span>
          </div>
          <div className="flex items-center gap-2">
            <ClockIcon className="h-4 w-4" />
            <span>{new Date(MOCK_ARTICLE.publishDate).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <EyeIcon className="h-4 w-4" />
            <span>{MOCK_ARTICLE.reads.toLocaleString()} reads</span>
          </div>
        </div>
        
        <p className="text-xl text-gray-400 leading-relaxed">{MOCK_ARTICLE.description}</p>
      </div>
      
      {!hasAccess ? (
        <div className="bg-surface border border-gray-800 rounded-lg p-8 text-center">
          <LockClosedIcon className="h-16 w-16 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Premium Content</h2>
          <p className="text-gray-400 mb-6">
            Unlock this article for {MOCK_ARTICLE.price} BNB
          </p>
          
          {txStatus !== 'idle' && (
            <div className="mb-6">
              <TransactionStatus status={txStatus} txHash={txHash} />
            </div>
          )}
          
          {!address ? (
            <p className="text-sm text-gray-400">Please connect your wallet to purchase</p>
          ) : (
            <button
              onClick={handlePurchase}
              disabled={txStatus === 'pending'}
              className="px-8 py-4 bg-primary text-bg font-semibold rounded-lg hover:bg-accent transition-all duration-base shadow-button hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {txStatus === 'pending' ? 'Processing...' : 'Pay to Read'}
            </button>
          )}
        </div>
      ) : (
        <div className="prose prose-invert max-w-none">
          <div 
            className="article-content"
            dangerouslySetInnerHTML={{ __html: MOCK_ARTICLE.content }}
          />
        </div>
      )}
      
      <style jsx global>{`
        .article-content h2 {
          font-size: 1.875rem;
          font-weight: 700;
          margin-top: 2rem;
          margin-bottom: 1rem;
          color: hsl(43, 96%, 50%);
        }
        
        .article-content p {
          margin-bottom: 1.5rem;
          line-height: 1.75;
          color: hsl(220, 10%, 90%);
        }
        
        .article-content ul {
          margin-bottom: 1.5rem;
          padding-left: 1.5rem;
        }
        
        .article-content li {
          margin-bottom: 0.5rem;
          color: hsl(220, 10%, 90%);
        }
      `}</style>
    </div>
  );
}

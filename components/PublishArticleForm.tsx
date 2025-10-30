'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { DocumentTextIcon, CurrencyDollarIcon } from '@heroicons/react/24/solid';
import { TransactionStatus } from './TransactionStatus';

export function PublishArticleForm() {
  const { address } = useAccount();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    price: '',
    category: 'Technology',
  });
  const [txStatus, setTxStatus] = useState<'idle' | 'pending' | 'confirmed' | 'failed'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address) return;
    
    setTxStatus('pending');
    
    // Simulate IPFS upload and smart contract interaction
    setTimeout(() => {
      setTxStatus('confirmed');
      setFormData({
        title: '',
        description: '',
        content: '',
        price: '',
        category: 'Technology',
      });
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="bg-surface border border-gray-800 rounded-lg p-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-2">
            Article Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-bg border border-gray-800 rounded-lg focus:outline-none focus:border-primary transition-colors duration-base text-text-light"
            placeholder="Enter your article title"
          />
        </div>
        
        <div>
          <label htmlFor="description" className="block text-sm font-medium mb-2">
            Short Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={3}
            className="w-full px-4 py-3 bg-bg border border-gray-800 rounded-lg focus:outline-none focus:border-primary transition-colors duration-base text-text-light resize-none"
            placeholder="Brief description of your article"
          />
        </div>
        
        <div>
          <label htmlFor="content" className="block text-sm font-medium mb-2">
            Article Content
          </label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            required
            rows={12}
            className="w-full px-4 py-3 bg-bg border border-gray-800 rounded-lg focus:outline-none focus:border-primary transition-colors duration-base text-text-light resize-none font-mono text-sm"
            placeholder="Write your article content here..."
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="category" className="block text-sm font-medium mb-2">
              Category
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-bg border border-gray-800 rounded-lg focus:outline-none focus:border-primary transition-colors duration-base text-text-light"
            >
              <option value="Technology">Technology</option>
              <option value="Development">Development</option>
              <option value="Finance">Finance</option>
              <option value="Design">Design</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="price" className="block text-sm font-medium mb-2">
              Price (BNB)
            </label>
            <div className="relative">
              <CurrencyDollarIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                step="0.0001"
                min="0.0001"
                className="w-full pl-12 pr-4 py-3 bg-bg border border-gray-800 rounded-lg focus:outline-none focus:border-primary transition-colors duration-base text-text-light"
                placeholder="0.001"
              />
            </div>
          </div>
        </div>
        
        {txStatus !== 'idle' && (
          <TransactionStatus status={txStatus} />
        )}
        
        {!address ? (
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 text-center">
            <p className="text-sm text-primary">Please connect your wallet to publish</p>
          </div>
        ) : (
          <button
            type="submit"
            disabled={txStatus === 'pending'}
            className="w-full px-8 py-4 bg-primary text-bg font-semibold rounded-lg hover:bg-accent transition-all duration-base shadow-button hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <DocumentTextIcon className="h-5 w-5" />
            {txStatus === 'pending' ? 'Publishing...' : 'Publish Article'}
          </button>
        )}
      </form>
    </div>
  );
}

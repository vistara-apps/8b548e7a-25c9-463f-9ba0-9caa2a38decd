import { PencilSquareIcon, CurrencyDollarIcon, BookOpenIcon, ChartBarIcon } from '@heroicons/react/24/solid';

export function HowItWorks() {
  const steps = [
    {
      icon: PencilSquareIcon,
      title: 'Publish Your Content',
      description: 'Create and publish articles with your desired pricing. Content is stored securely on IPFS.',
    },
    {
      icon: CurrencyDollarIcon,
      title: 'Set Your Price',
      description: 'Choose per-article pricing or subscription models. You control your monetization strategy.',
    },
    {
      icon: BookOpenIcon,
      title: 'Readers Pay to Access',
      description: 'Readers pay with BNB to unlock your premium content through secure smart contracts.',
    },
    {
      icon: ChartBarIcon,
      title: 'Earn Instantly',
      description: 'Receive instant royalties directly to your wallet with transparent, on-chain transactions.',
    },
  ];

  return (
    <section className="bg-surface/30 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-2">How It Works</h2>
          <p className="text-gray-400">Simple, transparent, and decentralized</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-surface border border-gray-800 rounded-lg p-6 hover:border-primary/50 transition-all duration-base h-full">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
                  <step.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary text-bg rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-gray-400">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { CheckCircleIcon, XCircleIcon, ClockIcon } from '@heroicons/react/24/solid';

interface TransactionStatusProps {
  status: 'pending' | 'confirmed' | 'failed' | 'processing';
  txHash?: string;
}

export function TransactionStatus({ status, txHash }: TransactionStatusProps) {
  const statusConfig = {
    pending: {
      icon: ClockIcon,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20',
      message: 'Transaction pending...',
    },
    processing: {
      icon: ClockIcon,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20',
      message: 'Processing transaction...',
    },
    confirmed: {
      icon: CheckCircleIcon,
      color: 'text-success',
      bgColor: 'bg-success/10',
      borderColor: 'border-success/20',
      message: 'Transaction confirmed!',
    },
    failed: {
      icon: XCircleIcon,
      color: 'text-error',
      bgColor: 'bg-error/10',
      borderColor: 'border-error/20',
      message: 'Transaction failed',
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className={`${config.bgColor} border ${config.borderColor} rounded-lg p-4`}>
      <div className="flex items-center gap-3">
        <Icon className={`h-6 w-6 ${config.color} ${status === 'pending' || status === 'processing' ? 'animate-spin' : ''}`} />
        <div className="flex-1">
          <p className={`font-medium ${config.color}`}>{config.message}</p>
          {txHash && (
            <a
              href={`https://bscscan.com/tx/${txHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 hover:text-primary transition-colors duration-base"
            >
              View on BSCScan →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

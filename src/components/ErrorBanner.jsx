import React from 'react';
import { RefreshCw, AlertCircle } from 'lucide-react';

export function ErrorBanner({ message, onRetry }) {
  return (
    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 flex items-center justify-between mb-6">
      <div className="flex items-center text-red-800 dark:text-red-200">
        <AlertCircle className="w-5 h-5 mr-3" />
        <span>{message || 'An error occurred while fetching data.'}</span>
      </div>
      {onRetry && (
        <button 
          onClick={onRetry}
          className="flex items-center px-4 py-2 bg-red-100 hover:bg-red-200 dark:bg-red-800 dark:hover:bg-red-700 text-red-800 dark:text-red-100 rounded transition-colors text-sm font-medium"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Retry
        </button>
      )}
    </div>
  );
}

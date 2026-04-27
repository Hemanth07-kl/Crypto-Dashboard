import React from 'react';

export function LoadingSkeleton() {
  return (
    <div className="w-full">
      {[...Array(10)].map((_, i) => (
        <div key={i} className="flex items-center space-x-4 py-4 border-b border-gray-100 dark:border-gray-800 animate-pulse">
          <div className="w-8 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
          <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700"></div>
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
            <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded w-1/6"></div>
          </div>
          <div className="w-24 h-4 bg-gray-200 dark:bg-gray-700 rounded hidden sm:block"></div>
          <div className="w-16 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
          <div className="w-20 h-4 bg-gray-200 dark:bg-gray-700 rounded hidden md:block"></div>
          <div className="w-24 h-10 bg-gray-200 dark:bg-gray-700 rounded hidden lg:block"></div>
        </div>
      ))}
    </div>
  );
}

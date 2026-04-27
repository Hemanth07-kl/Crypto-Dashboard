import React from 'react';
import { Portfolio } from '../components/Portfolio';
import { Briefcase } from 'lucide-react';

export function PortfolioPage({ coins }) {
  return (
    <div className="py-8">
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl">
            <Briefcase className="w-6 h-6" />
          </div>
          <h1 className="text-4xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">My Assets</h1>
        </div>
        <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">
          Real-time investment tracking and performance analytics.
        </p>
      </div>

      <Portfolio isOpen={true} onClose={() => {}} coins={coins} hideClose={true} />
    </div>
  );
}

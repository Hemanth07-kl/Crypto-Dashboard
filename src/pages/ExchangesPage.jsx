import React from 'react';
import { ExchangesSection } from '../components/ExchangesSection';
import { ShieldCheck } from 'lucide-react';

export function ExchangesPage() {
  return (
    <div className="py-8">
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-4xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">Verified Exchanges</h1>
        </div>
        <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">
          Top centralized cryptocurrency exchanges ranked by trust score.
        </p>
      </div>

      <ExchangesSection />
      
      <div className="mt-16 p-8 bg-blue-50 dark:bg-blue-900/20 rounded-[2.5rem] border border-blue-100 dark:border-blue-800/50">
        <h3 className="text-xl font-black text-blue-900 dark:text-blue-200 mb-4 uppercase tracking-tight">About Trust Scores</h3>
        <p className="text-blue-800 dark:text-blue-300 font-medium leading-relaxed">
          The trust score is a comprehensive rating based on exchange reported volume and order book data. Always perform your own due diligence.
        </p>
      </div>
    </div>
  );
}

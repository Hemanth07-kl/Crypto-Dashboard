import React from 'react';
import { Info, BookOpen, ShieldCheck, Zap } from 'lucide-react';

export function InfoPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          About Cryptocurrencies
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Learn the basics of the digital assets that are reshaping the global financial landscape.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400">
            <BookOpen className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">What is Cryptocurrency?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            A cryptocurrency is a digital or virtual currency that is secured by cryptography, 
            which makes it nearly impossible to counterfeit or double-spend. 
            Most cryptocurrencies are decentralized networks based on blockchain technology.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mb-6 text-green-600 dark:text-green-400">
            <Zap className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">How does it work?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Cryptocurrencies use various timestamping schemes, such as proof-of-work or proof-of-stake, 
            to "prove" the validity of transactions added to the ledger without the need for a trusted third party.
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 md:p-12 text-white overflow-hidden relative">
        <div className="relative z-10 max-w-3xl">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8" /> Why use CryptoDash?
          </h2>
          <p className="text-blue-100 text-lg mb-8 leading-relaxed">
            CryptoDash provides real-time data, professional charts, and portfolio tracking 
            to help you stay ahead in the fast-paced world of digital finance. 
            Our platform aggregates data from multiple reliable sources to give you a comprehensive market overview.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <div className="text-2xl font-bold mb-1">24/7</div>
              <div className="text-blue-200 text-sm">Monitoring</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-1">100%</div>
              <div className="text-blue-200 text-sm">Secure</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-1">Real-time</div>
              <div className="text-blue-200 text-sm">Updates</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-1">Free</div>
              <div className="text-blue-200 text-sm">Portfolio</div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
      </div>
    </div>
  );
}

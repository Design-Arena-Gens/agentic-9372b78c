'use client'

import { useState } from 'react'
import { Search, TrendingUp, Package, Download, Loader2 } from 'lucide-react'
import TrendAnalysis from './components/TrendAnalysis'
import ProductGenerator from './components/ProductGenerator'
import OpportunityFinder from './components/OpportunityFinder'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'analyze' | 'opportunities' | 'generate'>('analyze')

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Autonomous Research Agent
          </h1>
          <p className="text-xl text-gray-600">
            AI-Powered Digital Product Research & Creation Platform
          </p>
        </header>

        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          <nav className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('analyze')}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 font-semibold transition-colors ${
                activeTab === 'analyze'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              <TrendingUp size={20} />
              Trend Analysis
            </button>
            <button
              onClick={() => setActiveTab('opportunities')}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 font-semibold transition-colors ${
                activeTab === 'opportunities'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Search size={20} />
              Find Opportunities
            </button>
            <button
              onClick={() => setActiveTab('generate')}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 font-semibold transition-colors ${
                activeTab === 'generate'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Package size={20} />
              Generate Product
            </button>
          </nav>

          <div className="p-8">
            {activeTab === 'analyze' && <TrendAnalysis />}
            {activeTab === 'opportunities' && <OpportunityFinder />}
            {activeTab === 'generate' && <ProductGenerator />}
          </div>
        </div>

        <footer className="text-center mt-12 text-gray-600">
          <p>Powered by AI • Real-time Market Analysis • Autonomous Product Creation</p>
        </footer>
      </div>
    </main>
  )
}

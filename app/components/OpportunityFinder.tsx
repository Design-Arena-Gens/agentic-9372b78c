'use client'

import { useState } from 'react'
import { Loader2, AlertCircle, Search, TrendingUp, Target, DollarSign } from 'lucide-react'

interface Opportunity {
  id: string
  productType: string
  niche: string
  searchVolume: number
  competition: number
  profitPotential: number
  buyingIntent: number
  reason: string
  keywords: string[]
  estimatedRevenue: number
}

export default function OpportunityFinder() {
  const [minSearchVolume, setMinSearchVolume] = useState(1000)
  const [maxCompetition, setMaxCompetition] = useState(30)
  const [productTypes, setProductTypes] = useState<string[]>(['ebook', 'journal', 'template'])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [opportunities, setOpportunities] = useState<Opportunity[]>([])

  const productTypeOptions = [
    'ebook', 'journal', 'template', 'planner', 'coloring-book',
    'workbook', 'checklist', 'stickers', 'puzzle', 'printable'
  ]

  const toggleProductType = (type: string) => {
    setProductTypes(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    )
  }

  const findOpportunities = async () => {
    if (productTypes.length === 0) {
      setError('Please select at least one product type')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/find-opportunities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          minSearchVolume,
          maxCompetition,
          productTypes
        })
      })

      if (!response.ok) throw new Error('Search failed')

      const data = await response.json()
      setOpportunities(data.opportunities)
    } catch (err) {
      setError('Failed to find opportunities. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-50'
    if (score >= 60) return 'text-blue-600 bg-blue-50'
    if (score >= 40) return 'text-yellow-600 bg-yellow-50'
    return 'text-orange-600 bg-orange-50'
  }

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 mb-2">Search Criteria</h3>
        <p className="text-sm text-blue-700">
          Configure the parameters to identify high-potential digital product opportunities
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Minimum Search Volume (monthly)
          </label>
          <input
            type="number"
            value={minSearchVolume}
            onChange={(e) => setMinSearchVolume(Number(e.target.value))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Maximum Competition Score (0-100)
          </label>
          <input
            type="number"
            value={maxCompetition}
            onChange={(e) => setMaxCompetition(Number(e.target.value))}
            max={100}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Product Types
        </label>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {productTypeOptions.map(type => (
            <button
              key={type}
              onClick={() => toggleProductType(type)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                productTypes.includes(type)
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={findOpportunities}
        disabled={loading}
        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" size={20} />
            Scanning Market Opportunities...
          </>
        ) : (
          <>
            <Search size={20} />
            Find Opportunities
          </>
        )}
      </button>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {opportunities.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-800">
              Found {opportunities.length} High-Potential Opportunities
            </h3>
            <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">
              Export Results
            </button>
          </div>

          {opportunities.map((opp) => (
            <div key={opp.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-1">
                    {opp.niche}
                  </h4>
                  <p className="text-sm text-gray-600">
                    Product Type: <span className="font-medium capitalize">{opp.productType}</span>
                  </p>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-semibold ${getScoreColor(opp.profitPotential)}`}>
                  {opp.profitPotential}% Score
                </div>
              </div>

              <p className="text-gray-700 mb-4">{opp.reason}</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-xs text-gray-600 mb-1">Search Volume</div>
                  <div className="text-lg font-semibold text-gray-800">
                    {opp.searchVolume.toLocaleString()}
                  </div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-xs text-gray-600 mb-1">Competition</div>
                  <div className="text-lg font-semibold text-gray-800">
                    {opp.competition}%
                  </div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-xs text-gray-600 mb-1">Buying Intent</div>
                  <div className="text-lg font-semibold text-gray-800">
                    {opp.buyingIntent}%
                  </div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-xs text-gray-600 mb-1">Est. Revenue</div>
                  <div className="text-lg font-semibold text-gray-800">
                    ${opp.estimatedRevenue.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="text-xs text-gray-600 mb-2">Top Keywords:</div>
                <div className="flex flex-wrap gap-2">
                  {opp.keywords.map((keyword, idx) => (
                    <span key={idx} className="px-2 py-1 bg-indigo-50 text-indigo-700 text-xs rounded">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>

              <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors">
                Generate This Product
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

'use client'

import { useState } from 'react'
import { Loader2, AlertCircle, TrendingUp, DollarSign, Users, Star } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts'

interface TrendData {
  category: string
  searchVolume: number
  competition: number
  avgPrice: number
  growth: number
}

export default function TrendAnalysis() {
  const [platform, setPlatform] = useState('amazon')
  const [category, setCategory] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [trends, setTrends] = useState<TrendData[]>([])
  const [insights, setInsights] = useState<any>(null)

  const analyzeTrends = async () => {
    if (!category) {
      setError('Please enter a category to analyze')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/analyze-trends', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ platform, category })
      })

      if (!response.ok) throw new Error('Analysis failed')

      const data = await response.json()
      setTrends(data.trends)
      setInsights(data.insights)
    } catch (err) {
      setError('Failed to analyze trends. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Platform
          </label>
          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="amazon">Amazon</option>
            <option value="etsy">Etsy</option>
            <option value="gumroad">Gumroad</option>
            <option value="creative-market">Creative Market</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g., planners, coloring books, templates"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>
      </div>

      <button
        onClick={analyzeTrends}
        disabled={loading}
        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" size={20} />
            Analyzing Market Trends...
          </>
        ) : (
          <>
            <TrendingUp size={20} />
            Analyze Trends
          </>
        )}
      </button>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {trends.length > 0 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-blue-600 mb-2">
                <Users size={20} />
                <span className="text-sm font-medium">Avg Search Volume</span>
              </div>
              <p className="text-2xl font-bold text-gray-800">
                {Math.round(trends.reduce((acc, t) => acc + t.searchVolume, 0) / trends.length).toLocaleString()}
              </p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-green-600 mb-2">
                <DollarSign size={20} />
                <span className="text-sm font-medium">Avg Price</span>
              </div>
              <p className="text-2xl font-bold text-gray-800">
                ${(trends.reduce((acc, t) => acc + t.avgPrice, 0) / trends.length).toFixed(2)}
              </p>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-purple-600 mb-2">
                <TrendingUp size={20} />
                <span className="text-sm font-medium">Avg Growth</span>
              </div>
              <p className="text-2xl font-bold text-gray-800">
                {(trends.reduce((acc, t) => acc + t.growth, 0) / trends.length).toFixed(1)}%
              </p>
            </div>

            <div className="bg-orange-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-orange-600 mb-2">
                <Star size={20} />
                <span className="text-sm font-medium">Competition Level</span>
              </div>
              <p className="text-2xl font-bold text-gray-800">
                {(trends.reduce((acc, t) => acc + t.competition, 0) / trends.length).toFixed(1)}
              </p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Search Volume vs Competition</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={trends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="searchVolume" fill="#4f46e5" name="Search Volume" />
                <Bar dataKey="competition" fill="#f59e0b" name="Competition Score" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Growth Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="growth" stroke="#10b981" strokeWidth={2} name="Growth %" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {insights && (
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-indigo-900 mb-4">AI Insights</h3>
              <div className="space-y-3">
                <p className="text-gray-700"><strong>Top Opportunity:</strong> {insights.topOpportunity}</p>
                <p className="text-gray-700"><strong>Recommendation:</strong> {insights.recommendation}</p>
                <p className="text-gray-700"><strong>Market Sentiment:</strong> {insights.sentiment}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

'use client'

import { useState } from 'react'
import { Loader2, AlertCircle, Download, CheckCircle, Palette, FileText, Layout } from 'lucide-react'

interface GeneratedProduct {
  id: string
  type: string
  title: string
  description: string
  format: string
  downloadUrl: string
  preview: string
  features: string[]
  qaScore: number
}

export default function ProductGenerator() {
  const [productType, setProductType] = useState('ebook')
  const [niche, setNiche] = useState('')
  const [style, setStyle] = useState('modern')
  const [colorScheme, setColorScheme] = useState('professional')
  const [pages, setPages] = useState(20)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [generatedProduct, setGeneratedProduct] = useState<GeneratedProduct | null>(null)
  const [generationSteps, setGenerationSteps] = useState<string[]>([])

  const productTypes = [
    { value: 'ebook', label: 'eBook' },
    { value: 'journal', label: 'Journal' },
    { value: 'template', label: 'Template' },
    { value: 'planner', label: 'Planner' },
    { value: 'coloring-book', label: 'Coloring Book' },
    { value: 'workbook', label: 'Workbook' },
    { value: 'puzzle', label: 'Puzzle Book' },
    { value: 'stickers', label: 'Sticker Pack' }
  ]

  const styles = ['modern', 'minimalist', 'elegant', 'bold', 'playful', 'professional']
  const colorSchemes = ['professional', 'vibrant', 'pastel', 'monochrome', 'earthy', 'cosmic']

  const generateProduct = async () => {
    if (!niche) {
      setError('Please enter a niche or topic')
      return
    }

    setLoading(true)
    setError('')
    setGenerationSteps([])
    setGeneratedProduct(null)

    try {
      const response = await fetch('/api/generate-product', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productType,
          niche,
          style,
          colorScheme,
          pages
        })
      })

      if (!response.ok) throw new Error('Generation failed')

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          const chunk = decoder.decode(value)
          const lines = chunk.split('\n')

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = JSON.parse(line.slice(6))

              if (data.type === 'step') {
                setGenerationSteps(prev => [...prev, data.message])
              } else if (data.type === 'complete') {
                setGeneratedProduct(data.product)
              }
            }
          }
        }
      }
    } catch (err) {
      setError('Failed to generate product. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <h3 className="font-semibold text-green-900 mb-2">Product Generation</h3>
        <p className="text-sm text-green-700">
          AI-powered digital product creation with professional design and quality assurance
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Product Type
          </label>
          <select
            value={productType}
            onChange={(e) => setProductType(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {productTypes.map(type => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Niche / Topic
          </label>
          <input
            type="text"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            placeholder="e.g., productivity for entrepreneurs"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Palette className="inline mr-1" size={16} />
            Design Style
          </label>
          <select
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {styles.map(s => (
              <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Layout className="inline mr-1" size={16} />
            Color Scheme
          </label>
          <select
            value={colorScheme}
            onChange={(e) => setColorScheme(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {colorSchemes.map(c => (
              <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <FileText className="inline mr-1" size={16} />
            Number of Pages
          </label>
          <input
            type="number"
            value={pages}
            onChange={(e) => setPages(Number(e.target.value))}
            min={5}
            max={200}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>
      </div>

      <button
        onClick={generateProduct}
        disabled={loading}
        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" size={20} />
            Generating Product...
          </>
        ) : (
          <>
            <FileText size={20} />
            Generate Product
          </>
        )}
      </button>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {generationSteps.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Generation Progress</h3>
          <div className="space-y-2">
            {generationSteps.map((step, idx) => (
              <div key={idx} className="flex items-center gap-2 text-gray-700">
                <CheckCircle size={16} className="text-green-600" />
                <span className="text-sm">{step}</span>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-indigo-600">
                <Loader2 size={16} className="animate-spin" />
                <span className="text-sm">Processing...</span>
              </div>
            )}
          </div>
        </div>
      )}

      {generatedProduct && (
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
            <h3 className="text-2xl font-bold mb-2">{generatedProduct.title}</h3>
            <p className="text-indigo-100">{generatedProduct.description}</p>
          </div>

          <div className="p-6 space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-sm text-gray-600">Quality Assurance Score</div>
                  <div className="text-3xl font-bold text-green-600">{generatedProduct.qaScore}%</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">Format</div>
                  <div className="text-lg font-semibold text-gray-800">{generatedProduct.format}</div>
                </div>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${generatedProduct.qaScore}%` }}
                />
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Product Features</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {generatedProduct.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-gray-700">
                    <CheckCircle size={16} className="text-indigo-600 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <div className="flex gap-4">
                <button className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2">
                  <Download size={20} />
                  Download Product
                </button>
                <button className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                  Customize Further
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

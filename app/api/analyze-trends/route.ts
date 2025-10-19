import { NextRequest, NextResponse } from 'next/server'

// Simulated market data scraper
function scrapeMarketData(platform: string, category: string) {
  const niches = [
    'Budget Planner',
    'Meal Planning',
    'Fitness Tracker',
    'Goal Setting',
    'Habit Tracker',
    'Daily Journal',
    'Gratitude Journal',
    'Reading Log'
  ]

  return niches.slice(0, 6).map(niche => ({
    category: niche,
    searchVolume: Math.floor(Math.random() * 50000) + 10000,
    competition: Math.floor(Math.random() * 100),
    avgPrice: parseFloat((Math.random() * 30 + 5).toFixed(2)),
    growth: parseFloat((Math.random() * 100 - 20).toFixed(1))
  }))
}

// Simulated AI insights generator
function generateInsights(trends: any[]) {
  const topTrend = trends.reduce((max, t) =>
    (t.searchVolume / (t.competition + 1)) > (max.searchVolume / (max.competition + 1)) ? t : max
  )

  return {
    topOpportunity: `${topTrend.category} shows exceptional potential with ${topTrend.searchVolume.toLocaleString()} monthly searches and only ${topTrend.competition}% competition.`,
    recommendation: `Focus on creating high-quality ${topTrend.category.toLowerCase()} products with unique value propositions. Consider bundle offerings to increase average order value.`,
    sentiment: `Market sentiment is ${topTrend.growth > 0 ? 'positive' : 'cautious'} with ${Math.abs(topTrend.growth)}% ${topTrend.growth > 0 ? 'growth' : 'decline'} in recent months.`
  }
}

export async function POST(request: NextRequest) {
  try {
    const { platform, category } = await request.json()

    if (!category) {
      return NextResponse.json(
        { error: 'Category is required' },
        { status: 400 }
      )
    }

    // Simulate scraping delay
    await new Promise(resolve => setTimeout(resolve, 1500))

    const trends = scrapeMarketData(platform, category)
    const insights = generateInsights(trends)

    return NextResponse.json({
      trends,
      insights,
      timestamp: new Date().toISOString(),
      platform,
      category
    })

  } catch (error) {
    console.error('Trend analysis error:', error)
    return NextResponse.json(
      { error: 'Failed to analyze trends' },
      { status: 500 }
    )
  }
}

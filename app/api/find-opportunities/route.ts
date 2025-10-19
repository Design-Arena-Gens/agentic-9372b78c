import { NextRequest, NextResponse } from 'next/server'

// Simulated opportunity detection algorithm
function detectOpportunities(
  minSearchVolume: number,
  maxCompetition: number,
  productTypes: string[]
) {
  const niches = [
    {
      niche: 'Productivity System for Remote Workers',
      productType: 'template',
      keywords: ['remote work planner', 'productivity template', 'work from home organizer']
    },
    {
      niche: 'Mindfulness Journal for Busy Professionals',
      productType: 'journal',
      keywords: ['mindfulness journal', 'stress relief journal', 'meditation tracker']
    },
    {
      niche: 'Meal Prep Planner for Fitness Enthusiasts',
      productType: 'planner',
      keywords: ['meal prep template', 'fitness meal planner', 'nutrition tracker']
    },
    {
      niche: 'Budget Tracker for College Students',
      productType: 'template',
      keywords: ['student budget', 'college finance tracker', 'expense template']
    },
    {
      niche: 'Habit Building Workbook for Goal Achievers',
      productType: 'workbook',
      keywords: ['habit tracker', 'goal setting workbook', 'personal development']
    },
    {
      niche: 'Content Calendar for Social Media Managers',
      productType: 'template',
      keywords: ['content calendar', 'social media planner', 'post scheduler']
    },
    {
      niche: 'Gratitude Journal with Prompts',
      productType: 'journal',
      keywords: ['gratitude journal', 'daily thankfulness', 'positivity journal']
    },
    {
      niche: 'Wedding Planning Checklist Bundle',
      productType: 'template',
      keywords: ['wedding planner', 'wedding checklist', 'marriage planning']
    }
  ]

  return niches
    .filter(n => productTypes.includes(n.productType))
    .map(n => {
      const searchVolume = Math.floor(Math.random() * 40000) + minSearchVolume
      const competition = Math.floor(Math.random() * maxCompetition)
      const buyingIntent = Math.floor(Math.random() * 30) + 65
      const profitPotential = Math.floor(
        ((searchVolume / 1000) * buyingIntent * (100 - competition)) / 100
      )

      return {
        id: Math.random().toString(36).substr(2, 9),
        niche: n.niche,
        productType: n.productType,
        searchVolume,
        competition,
        buyingIntent,
        profitPotential: Math.min(99, Math.max(40, profitPotential)),
        reason: `This niche has strong buying signals with ${buyingIntent}% intent score, minimal competition, and a growing audience seeking ${n.productType} solutions.`,
        keywords: n.keywords,
        estimatedRevenue: Math.floor((searchVolume * buyingIntent * 0.02 * (15 + Math.random() * 25)))
      }
    })
    .sort((a, b) => b.profitPotential - a.profitPotential)
    .slice(0, 5)
}

export async function POST(request: NextRequest) {
  try {
    const { minSearchVolume, maxCompetition, productTypes } = await request.json()

    if (!productTypes || productTypes.length === 0) {
      return NextResponse.json(
        { error: 'At least one product type is required' },
        { status: 400 }
      )
    }

    // Simulate market scanning delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    const opportunities = detectOpportunities(
      minSearchVolume,
      maxCompetition,
      productTypes
    )

    return NextResponse.json({
      opportunities,
      timestamp: new Date().toISOString(),
      criteria: { minSearchVolume, maxCompetition, productTypes }
    })

  } catch (error) {
    console.error('Opportunity detection error:', error)
    return NextResponse.json(
      { error: 'Failed to find opportunities' },
      { status: 500 }
    )
  }
}

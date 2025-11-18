import { NextRequest, NextResponse } from 'next/server'
import { DataFetcher } from '@/lib/data-fetcher'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { source } = body

    const fetcher = new DataFetcher()

    if (source === 'github') {
      const data = await fetcher.fetchGitHubData()
      return NextResponse.json({ success: true, data })
    }

    if (source === 'spotify') {
      const data = await fetcher.fetchSpotifyData()
      return NextResponse.json({ success: true, data })
    }

    if (source === 'twitter') {
      const data = await fetcher.fetchTwitterData()
      return NextResponse.json({ success: true, data })
    }

    if (source === 'all') {
      const data = await fetcher.fetchAllData()
      return NextResponse.json({ success: true, data })
    }

    return NextResponse.json(
      { error: 'Invalid source. Use: github, spotify, twitter, or all' },
      { status: 400 }
    )
  } catch (error) {
    console.error('Error syncing data:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to sync data' },
      { status: 500 }
    )
  }
}

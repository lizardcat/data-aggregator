import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { CorrelationFinder } from '@/lib/correlation-finder'
import { AggregatedData } from '@/types'

export async function GET(request: NextRequest) {
  try {
    // Fetch historical data from the last 30 days
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const [githubData, spotifyData, twitterData] = await Promise.all([
      prisma.gitHubData.findMany({
        where: { timestamp: { gte: thirtyDaysAgo } },
        orderBy: { timestamp: 'asc' },
      }),
      prisma.spotifyData.findMany({
        where: { timestamp: { gte: thirtyDaysAgo } },
        orderBy: { timestamp: 'asc' },
      }),
      prisma.twitterData.findMany({
        where: { timestamp: { gte: thirtyDaysAgo } },
        orderBy: { timestamp: 'asc' },
      }),
    ])

    // Combine data into aggregated format
    const maxLength = Math.max(githubData.length, spotifyData.length, twitterData.length)
    const historicalData: AggregatedData[] = []

    for (let i = 0; i < maxLength; i++) {
      const entry: AggregatedData = {
        lastUpdated: new Date(),
      }

      if (githubData[i]) {
        entry.github = {
          id: githubData[i].id,
          totalCommits: githubData[i].totalCommits,
          totalPRs: githubData[i].totalPRs,
          totalIssues: githubData[i].totalIssues,
          totalStars: githubData[i].totalStars,
          languageBreakdown: JSON.parse(githubData[i].languageBreakdown),
          contributionGraph: JSON.parse(githubData[i].contributionGraph),
          topRepositories: JSON.parse(githubData[i].topRepositories),
          timestamp: githubData[i].timestamp,
        }
      }

      if (spotifyData[i]) {
        entry.spotify = {
          id: spotifyData[i].id,
          topArtists: JSON.parse(spotifyData[i].topArtists),
          topTracks: JSON.parse(spotifyData[i].topTracks),
          listeningTime: spotifyData[i].listeningTime,
          genreBreakdown: JSON.parse(spotifyData[i].genreBreakdown),
          recentlyPlayed: JSON.parse(spotifyData[i].recentlyPlayed),
          timestamp: spotifyData[i].timestamp,
        }
      }

      if (twitterData[i]) {
        entry.twitter = {
          id: twitterData[i].id,
          totalTweets: twitterData[i].totalTweets,
          totalLikes: twitterData[i].totalLikes,
          totalRetweets: twitterData[i].totalRetweets,
          followerCount: twitterData[i].followerCount,
          followingCount: twitterData[i].followingCount,
          engagementRate: twitterData[i].engagementRate,
          topTweets: JSON.parse(twitterData[i].topTweets),
          timestamp: twitterData[i].timestamp,
        }
      }

      historicalData.push(entry)
    }

    const finder = new CorrelationFinder()
    const correlations = finder.findCorrelations(historicalData)

    return NextResponse.json({ correlations })
  } catch (error) {
    console.error('Error finding correlations:', error)
    return NextResponse.json(
      { error: 'Failed to find correlations' },
      { status: 500 }
    )
  }
}

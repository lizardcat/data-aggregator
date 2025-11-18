import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { GitHubStats, SpotifyStats, TwitterStats } from '@/types'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const source = searchParams.get('source')
    const timeRange = searchParams.get('timeRange') || 'month'

    // Calculate date range
    const now = new Date()
    let startDate = new Date()

    switch (timeRange) {
      case 'week':
        startDate.setDate(now.getDate() - 7)
        break
      case 'month':
        startDate.setMonth(now.getMonth() - 1)
        break
      case 'year':
        startDate.setFullYear(now.getFullYear() - 1)
        break
      case 'all':
        startDate = new Date(0)
        break
    }

    if (source === 'github' || !source) {
      const githubData = await prisma.gitHubData.findFirst({
        where: {
          timestamp: {
            gte: startDate,
          },
        },
        orderBy: {
          timestamp: 'desc',
        },
      })

      if (githubData) {
        const stats: GitHubStats = {
          id: githubData.id,
          totalCommits: githubData.totalCommits,
          totalPRs: githubData.totalPRs,
          totalIssues: githubData.totalIssues,
          totalStars: githubData.totalStars,
          languageBreakdown: JSON.parse(githubData.languageBreakdown),
          contributionGraph: JSON.parse(githubData.contributionGraph),
          topRepositories: JSON.parse(githubData.topRepositories),
          timestamp: githubData.timestamp,
        }

        if (source === 'github') {
          return NextResponse.json(stats)
        }

        return NextResponse.json({ github: stats })
      }
    }

    if (source === 'spotify' || !source) {
      const spotifyData = await prisma.spotifyData.findFirst({
        where: {
          timestamp: {
            gte: startDate,
          },
        },
        orderBy: {
          timestamp: 'desc',
        },
      })

      if (spotifyData) {
        const stats: SpotifyStats = {
          id: spotifyData.id,
          topArtists: JSON.parse(spotifyData.topArtists),
          topTracks: JSON.parse(spotifyData.topTracks),
          listeningTime: spotifyData.listeningTime,
          genreBreakdown: JSON.parse(spotifyData.genreBreakdown),
          recentlyPlayed: JSON.parse(spotifyData.recentlyPlayed),
          timestamp: spotifyData.timestamp,
        }

        if (source === 'spotify') {
          return NextResponse.json(stats)
        }

        return NextResponse.json({ spotify: stats })
      }
    }

    if (source === 'twitter' || !source) {
      const twitterData = await prisma.twitterData.findFirst({
        where: {
          timestamp: {
            gte: startDate,
          },
        },
        orderBy: {
          timestamp: 'desc',
        },
      })

      if (twitterData) {
        const stats: TwitterStats = {
          id: twitterData.id,
          totalTweets: twitterData.totalTweets,
          totalLikes: twitterData.totalLikes,
          totalRetweets: twitterData.totalRetweets,
          followerCount: twitterData.followerCount,
          followingCount: twitterData.followingCount,
          engagementRate: twitterData.engagementRate,
          topTweets: JSON.parse(twitterData.topTweets),
          timestamp: twitterData.timestamp,
        }

        if (source === 'twitter') {
          return NextResponse.json(stats)
        }

        return NextResponse.json({ twitter: stats })
      }
    }

    // If no source specified, return all data
    const [githubData, spotifyData, twitterData] = await Promise.all([
      prisma.gitHubData.findFirst({
        where: { timestamp: { gte: startDate } },
        orderBy: { timestamp: 'desc' },
      }),
      prisma.spotifyData.findFirst({
        where: { timestamp: { gte: startDate } },
        orderBy: { timestamp: 'desc' },
      }),
      prisma.twitterData.findFirst({
        where: { timestamp: { gte: startDate } },
        orderBy: { timestamp: 'desc' },
      }),
    ])

    const response: any = {}

    if (githubData) {
      response.github = {
        id: githubData.id,
        totalCommits: githubData.totalCommits,
        totalPRs: githubData.totalPRs,
        totalIssues: githubData.totalIssues,
        totalStars: githubData.totalStars,
        languageBreakdown: JSON.parse(githubData.languageBreakdown),
        contributionGraph: JSON.parse(githubData.contributionGraph),
        topRepositories: JSON.parse(githubData.topRepositories),
        timestamp: githubData.timestamp,
      }
    }

    if (spotifyData) {
      response.spotify = {
        id: spotifyData.id,
        topArtists: JSON.parse(spotifyData.topArtists),
        topTracks: JSON.parse(spotifyData.topTracks),
        listeningTime: spotifyData.listeningTime,
        genreBreakdown: JSON.parse(spotifyData.genreBreakdown),
        recentlyPlayed: JSON.parse(spotifyData.recentlyPlayed),
        timestamp: spotifyData.timestamp,
      }
    }

    if (twitterData) {
      response.twitter = {
        id: twitterData.id,
        totalTweets: twitterData.totalTweets,
        totalLikes: twitterData.totalLikes,
        totalRetweets: twitterData.totalRetweets,
        followerCount: twitterData.followerCount,
        followingCount: twitterData.followingCount,
        engagementRate: twitterData.engagementRate,
        topTweets: JSON.parse(twitterData.topTweets),
        timestamp: twitterData.timestamp,
      }
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch data' },
      { status: 500 }
    )
  }
}

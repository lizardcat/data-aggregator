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
    const [githubData, spotifyData, twitterData, wakatimeData, goodreadsData, steamData, lastfmData, stackoverflowData] = await Promise.all([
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
      prisma.wakaTimeData.findFirst({
        where: { timestamp: { gte: startDate } },
        orderBy: { timestamp: 'desc' },
      }),
      prisma.goodreadsData.findFirst({
        where: { timestamp: { gte: startDate } },
        orderBy: { timestamp: 'desc' },
      }),
      prisma.steamData.findFirst({
        where: { timestamp: { gte: startDate } },
        orderBy: { timestamp: 'desc' },
      }),
      prisma.lastFmData.findFirst({
        where: { timestamp: { gte: startDate } },
        orderBy: { timestamp: 'desc' },
      }),
      prisma.stackOverflowData.findFirst({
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

    if (wakatimeData) {
      response.wakatime = {
        id: wakatimeData.id,
        totalSeconds: wakatimeData.totalSeconds,
        dailyAverage: wakatimeData.dailyAverage,
        languageBreakdown: JSON.parse(wakatimeData.languageBreakdown),
        editorBreakdown: JSON.parse(wakatimeData.editorBreakdown),
        projectBreakdown: JSON.parse(wakatimeData.projectBreakdown),
        bestDay: JSON.parse(wakatimeData.bestDay),
        topLanguage: wakatimeData.topLanguage,
        timestamp: wakatimeData.timestamp,
      }
    }

    if (goodreadsData) {
      response.goodreads = {
        id: goodreadsData.id,
        booksRead: goodreadsData.booksRead,
        pagesRead: goodreadsData.pagesRead,
        averageRating: goodreadsData.averageRating,
        currentlyReading: goodreadsData.currentlyReading,
        toRead: goodreadsData.toRead,
        topBooks: JSON.parse(goodreadsData.topBooks),
        yearlyGoal: goodreadsData.yearlyGoal ? JSON.parse(goodreadsData.yearlyGoal) : undefined,
        timestamp: goodreadsData.timestamp,
      }
    }

    if (steamData) {
      response.steam = {
        id: steamData.id,
        totalGames: steamData.totalGames,
        totalPlaytime: steamData.totalPlaytime,
        recentPlaytime: steamData.recentPlaytime,
        topGames: JSON.parse(steamData.topGames),
        achievementStats: JSON.parse(steamData.achievementStats),
        timestamp: steamData.timestamp,
      }
    }

    if (lastfmData) {
      response.lastfm = {
        id: lastfmData.id,
        totalScrobbles: lastfmData.totalScrobbles,
        topArtists: JSON.parse(lastfmData.topArtists),
        topTracks: JSON.parse(lastfmData.topTracks),
        topAlbums: JSON.parse(lastfmData.topAlbums),
        recentTracks: JSON.parse(lastfmData.recentTracks),
        timestamp: lastfmData.timestamp,
      }
    }

    if (stackoverflowData) {
      response.stackoverflow = {
        id: stackoverflowData.id,
        reputation: stackoverflowData.reputation,
        badges: JSON.parse(stackoverflowData.badges),
        questionCount: stackoverflowData.questionCount,
        answerCount: stackoverflowData.answerCount,
        acceptRate: stackoverflowData.acceptRate,
        topTags: JSON.parse(stackoverflowData.topTags),
        recentActivity: JSON.parse(stackoverflowData.recentActivity),
        timestamp: stackoverflowData.timestamp,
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

import { GitHubClient } from './integrations/github'
import { SpotifyClient } from './integrations/spotify'
import { TwitterClient } from './integrations/twitter'
import { WakaTimeClient } from './integrations/wakatime'
import { GoodreadsClient } from './integrations/goodreads'
import { SteamClient } from './integrations/steam'
import { LastFmClient } from './integrations/lastfm'
import { StackOverflowClient } from './integrations/stackoverflow'
import { prisma } from './prisma'

export class DataFetcher {
  private githubClient?: GitHubClient
  private spotifyClient?: SpotifyClient
  private twitterClient?: TwitterClient
  private wakatimeClient?: WakaTimeClient
  private goodreadsClient?: GoodreadsClient
  private steamClient?: SteamClient
  private lastfmClient?: LastFmClient
  private stackoverflowClient?: StackOverflowClient

  constructor() {
    // Initialize clients with environment variables
    if (process.env.GITHUB_TOKEN && process.env.GITHUB_USERNAME) {
      this.githubClient = new GitHubClient(
        process.env.GITHUB_TOKEN,
        process.env.GITHUB_USERNAME
      )
    }

    if (
      process.env.SPOTIFY_CLIENT_ID &&
      process.env.SPOTIFY_CLIENT_SECRET &&
      process.env.SPOTIFY_REFRESH_TOKEN
    ) {
      this.spotifyClient = new SpotifyClient(
        process.env.SPOTIFY_CLIENT_ID,
        process.env.SPOTIFY_CLIENT_SECRET,
        process.env.SPOTIFY_REFRESH_TOKEN
      )
    }

    if (
      process.env.TWITTER_API_KEY &&
      process.env.TWITTER_API_SECRET &&
      process.env.TWITTER_ACCESS_TOKEN &&
      process.env.TWITTER_ACCESS_SECRET
    ) {
      this.twitterClient = new TwitterClient(
        process.env.TWITTER_API_KEY,
        process.env.TWITTER_API_SECRET,
        process.env.TWITTER_ACCESS_TOKEN,
        process.env.TWITTER_ACCESS_SECRET
      )
    }

    if (process.env.WAKATIME_API_KEY) {
      this.wakatimeClient = new WakaTimeClient(process.env.WAKATIME_API_KEY)
    }

    if (process.env.GOODREADS_API_KEY && process.env.GOODREADS_USER_ID) {
      this.goodreadsClient = new GoodreadsClient(
        process.env.GOODREADS_API_KEY,
        process.env.GOODREADS_USER_ID
      )
    }

    if (process.env.STEAM_API_KEY && process.env.STEAM_ID) {
      this.steamClient = new SteamClient(
        process.env.STEAM_API_KEY,
        process.env.STEAM_ID
      )
    }

    if (process.env.LASTFM_API_KEY && process.env.LASTFM_USERNAME) {
      this.lastfmClient = new LastFmClient(
        process.env.LASTFM_API_KEY,
        process.env.LASTFM_USERNAME
      )
    }

    if (process.env.STACKOVERFLOW_USER_ID) {
      this.stackoverflowClient = new StackOverflowClient(
        process.env.STACKOVERFLOW_USER_ID,
        process.env.STACKOVERFLOW_API_KEY
      )
    }
  }

  async fetchGitHubData() {
    if (!this.githubClient) {
      throw new Error('GitHub client not initialized')
    }

    try {
      const stats = await this.githubClient.getStats()

      await prisma.gitHubData.create({
        data: {
          totalCommits: stats.totalCommits,
          totalPRs: stats.totalPRs,
          totalIssues: stats.totalIssues,
          totalStars: stats.totalStars,
          languageBreakdown: JSON.stringify(stats.languageBreakdown),
          contributionGraph: JSON.stringify(stats.contributionGraph),
          topRepositories: JSON.stringify(stats.topRepositories),
        },
      })

      await this.logSync('github', 'success', 'GitHub data fetched successfully')
      return stats
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      await this.logSync('github', 'error', errorMessage)
      throw error
    }
  }

  async fetchSpotifyData() {
    if (!this.spotifyClient) {
      throw new Error('Spotify client not initialized')
    }

    try {
      const stats = await this.spotifyClient.getStats()

      await prisma.spotifyData.create({
        data: {
          topArtists: JSON.stringify(stats.topArtists),
          topTracks: JSON.stringify(stats.topTracks),
          listeningTime: stats.listeningTime,
          genreBreakdown: JSON.stringify(stats.genreBreakdown),
          recentlyPlayed: JSON.stringify(stats.recentlyPlayed),
        },
      })

      await this.logSync('spotify', 'success', 'Spotify data fetched successfully')
      return stats
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      await this.logSync('spotify', 'error', errorMessage)
      throw error
    }
  }

  async fetchTwitterData() {
    if (!this.twitterClient) {
      throw new Error('Twitter client not initialized')
    }

    try {
      const stats = await this.twitterClient.getStats()

      await prisma.twitterData.create({
        data: {
          totalTweets: stats.totalTweets,
          totalLikes: stats.totalLikes,
          totalRetweets: stats.totalRetweets,
          followerCount: stats.followerCount,
          followingCount: stats.followingCount,
          engagementRate: stats.engagementRate,
          topTweets: JSON.stringify(stats.topTweets),
        },
      })

      await this.logSync('twitter', 'success', 'Twitter data fetched successfully')
      return stats
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      await this.logSync('twitter', 'error', errorMessage)
      throw error
    }
  }

  async fetchWakaTimeData() {
    if (!this.wakatimeClient) {
      throw new Error('WakaTime client not initialized')
    }

    try {
      const stats = await this.wakatimeClient.getStats()

      await prisma.wakaTimeData.create({
        data: {
          totalSeconds: stats.totalSeconds,
          dailyAverage: stats.dailyAverage,
          languageBreakdown: JSON.stringify(stats.languageBreakdown),
          editorBreakdown: JSON.stringify(stats.editorBreakdown),
          projectBreakdown: JSON.stringify(stats.projectBreakdown),
          bestDay: JSON.stringify(stats.bestDay),
          topLanguage: stats.topLanguage,
        },
      })

      await this.logSync('wakatime', 'success', 'WakaTime data fetched successfully')
      return stats
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      await this.logSync('wakatime', 'error', errorMessage)
      throw error
    }
  }

  async fetchGoodreadsData() {
    if (!this.goodreadsClient) {
      throw new Error('Goodreads client not initialized')
    }

    try {
      const stats = await this.goodreadsClient.getStats()

      await prisma.goodreadsData.create({
        data: {
          booksRead: stats.booksRead,
          pagesRead: stats.pagesRead,
          averageRating: stats.averageRating,
          currentlyReading: stats.currentlyReading,
          toRead: stats.toRead,
          topBooks: JSON.stringify(stats.topBooks),
          yearlyGoal: stats.yearlyGoal ? JSON.stringify(stats.yearlyGoal) : null,
        },
      })

      await this.logSync('goodreads', 'success', 'Goodreads data fetched successfully')
      return stats
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      await this.logSync('goodreads', 'error', errorMessage)
      throw error
    }
  }

  async fetchSteamData() {
    if (!this.steamClient) {
      throw new Error('Steam client not initialized')
    }

    try {
      const stats = await this.steamClient.getStats()

      await prisma.steamData.create({
        data: {
          totalGames: stats.totalGames,
          totalPlaytime: stats.totalPlaytime,
          recentPlaytime: stats.recentPlaytime,
          topGames: JSON.stringify(stats.topGames),
          achievementStats: JSON.stringify(stats.achievementStats),
        },
      })

      await this.logSync('steam', 'success', 'Steam data fetched successfully')
      return stats
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      await this.logSync('steam', 'error', errorMessage)
      throw error
    }
  }

  async fetchLastFmData() {
    if (!this.lastfmClient) {
      throw new Error('Last.fm client not initialized')
    }

    try {
      const stats = await this.lastfmClient.getStats()

      await prisma.lastFmData.create({
        data: {
          totalScrobbles: stats.totalScrobbles,
          topArtists: JSON.stringify(stats.topArtists),
          topTracks: JSON.stringify(stats.topTracks),
          topAlbums: JSON.stringify(stats.topAlbums),
          recentTracks: JSON.stringify(stats.recentTracks),
        },
      })

      await this.logSync('lastfm', 'success', 'Last.fm data fetched successfully')
      return stats
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      await this.logSync('lastfm', 'error', errorMessage)
      throw error
    }
  }

  async fetchStackOverflowData() {
    if (!this.stackoverflowClient) {
      throw new Error('Stack Overflow client not initialized')
    }

    try {
      const stats = await this.stackoverflowClient.getStats()

      await prisma.stackOverflowData.create({
        data: {
          reputation: stats.reputation,
          badges: JSON.stringify(stats.badges),
          questionCount: stats.questionCount,
          answerCount: stats.answerCount,
          acceptRate: stats.acceptRate,
          topTags: JSON.stringify(stats.topTags),
          recentActivity: JSON.stringify(stats.recentActivity),
        },
      })

      await this.logSync('stackoverflow', 'success', 'Stack Overflow data fetched successfully')
      return stats
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      await this.logSync('stackoverflow', 'error', errorMessage)
      throw error
    }
  }

  async fetchAllData() {
    const results = await Promise.allSettled([
      this.githubClient ? this.fetchGitHubData() : Promise.resolve(null),
      this.spotifyClient ? this.fetchSpotifyData() : Promise.resolve(null),
      this.twitterClient ? this.fetchTwitterData() : Promise.resolve(null),
      this.wakatimeClient ? this.fetchWakaTimeData() : Promise.resolve(null),
      this.goodreadsClient ? this.fetchGoodreadsData() : Promise.resolve(null),
      this.steamClient ? this.fetchSteamData() : Promise.resolve(null),
      this.lastfmClient ? this.fetchLastFmData() : Promise.resolve(null),
      this.stackoverflowClient ? this.fetchStackOverflowData() : Promise.resolve(null),
    ])

    return {
      github: results[0].status === 'fulfilled' ? results[0].value : null,
      spotify: results[1].status === 'fulfilled' ? results[1].value : null,
      twitter: results[2].status === 'fulfilled' ? results[2].value : null,
      wakatime: results[3].status === 'fulfilled' ? results[3].value : null,
      goodreads: results[4].status === 'fulfilled' ? results[4].value : null,
      steam: results[5].status === 'fulfilled' ? results[5].value : null,
      lastfm: results[6].status === 'fulfilled' ? results[6].value : null,
      stackoverflow: results[7].status === 'fulfilled' ? results[7].value : null,
    }
  }

  private async logSync(source: string, status: string, message?: string) {
    await prisma.syncLog.create({
      data: {
        source,
        status,
        message,
      },
    })
  }
}

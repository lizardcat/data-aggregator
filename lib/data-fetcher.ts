import { GitHubClient } from './integrations/github'
import { SpotifyClient } from './integrations/spotify'
import { TwitterClient } from './integrations/twitter'
import { prisma } from './prisma'

export class DataFetcher {
  private githubClient?: GitHubClient
  private spotifyClient?: SpotifyClient
  private twitterClient?: TwitterClient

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

  async fetchAllData() {
    const results = await Promise.allSettled([
      this.githubClient ? this.fetchGitHubData() : Promise.resolve(null),
      this.spotifyClient ? this.fetchSpotifyData() : Promise.resolve(null),
      this.twitterClient ? this.fetchTwitterData() : Promise.resolve(null),
    ])

    return {
      github: results[0].status === 'fulfilled' ? results[0].value : null,
      spotify: results[1].status === 'fulfilled' ? results[1].value : null,
      twitter: results[2].status === 'fulfilled' ? results[2].value : null,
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

import axios from 'axios'
import { TwitterStats } from '@/types'
import crypto from 'crypto'

const TWITTER_API = 'https://api.twitter.com/2'

export class TwitterClient {
  private apiKey: string
  private apiSecret: string
  private accessToken: string
  private accessSecret: string

  constructor(
    apiKey: string,
    apiSecret: string,
    accessToken: string,
    accessSecret: string
  ) {
    this.apiKey = apiKey
    this.apiSecret = apiSecret
    this.accessToken = accessToken
    this.accessSecret = accessSecret
  }

  private generateOAuthHeader(method: string, url: string): string {
    const oauth_timestamp = Math.floor(Date.now() / 1000).toString()
    const oauth_nonce = crypto.randomBytes(32).toString('base64')

    const oauth_params: Record<string, string> = {
      oauth_consumer_key: this.apiKey,
      oauth_nonce,
      oauth_signature_method: 'HMAC-SHA1',
      oauth_timestamp,
      oauth_token: this.accessToken,
      oauth_version: '1.0',
    }

    // Create signature base string
    const params_string = Object.keys(oauth_params)
      .sort()
      .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(oauth_params[key])}`)
      .join('&')

    const signature_base = `${method.toUpperCase()}&${encodeURIComponent(url)}&${encodeURIComponent(params_string)}`

    // Create signing key
    const signing_key = `${encodeURIComponent(this.apiSecret)}&${encodeURIComponent(this.accessSecret)}`

    // Generate signature
    const oauth_signature = crypto
      .createHmac('sha1', signing_key)
      .update(signature_base)
      .digest('base64')

    oauth_params['oauth_signature'] = oauth_signature

    // Create OAuth header
    const oauth_header =
      'OAuth ' +
      Object.keys(oauth_params)
        .sort()
        .map((key) => `${encodeURIComponent(key)}="${encodeURIComponent(oauth_params[key])}"`)
        .join(', ')

    return oauth_header
  }

  private async fetch(endpoint: string) {
    const url = `${TWITTER_API}${endpoint}`
    const oauth_header = this.generateOAuthHeader('GET', url)

    const response = await axios.get(url, {
      headers: {
        Authorization: oauth_header,
      },
    })
    return response.data
  }

  async getUserInfo() {
    // Get authenticated user info
    return this.fetch('/users/me?user.fields=public_metrics,created_at')
  }

  async getUserTweets(userId: string) {
    return this.fetch(
      `/users/${userId}/tweets?max_results=100&tweet.fields=public_metrics,created_at`
    )
  }

  async getStats(): Promise<TwitterStats> {
    try {
      const userInfo = await this.getUserInfo()
      const userId = userInfo.data.id
      const metrics = userInfo.data.public_metrics

      const tweets = await this.getUserTweets(userId)

      const topTweets = (tweets.data || [])
        .sort(
          (a: any, b: any) =>
            b.public_metrics.like_count - a.public_metrics.like_count
        )
        .slice(0, 10)
        .map((tweet: any) => ({
          text: tweet.text,
          likes: tweet.public_metrics.like_count,
          retweets: tweet.public_metrics.retweet_count,
          createdAt: tweet.created_at,
        }))

      const totalLikes = (tweets.data || []).reduce(
        (sum: number, tweet: any) => sum + tweet.public_metrics.like_count,
        0
      )

      const totalRetweets = (tweets.data || []).reduce(
        (sum: number, tweet: any) => sum + tweet.public_metrics.retweet_count,
        0
      )

      const engagementRate =
        metrics.followers_count > 0
          ? ((totalLikes + totalRetweets) / metrics.followers_count) * 100
          : 0

      return {
        id: `twitter-${Date.now()}`,
        totalTweets: metrics.tweet_count || 0,
        totalLikes,
        totalRetweets,
        followerCount: metrics.followers_count || 0,
        followingCount: metrics.following_count || 0,
        engagementRate,
        topTweets,
        timestamp: new Date(),
      }
    } catch (error) {
      console.error('Error fetching Twitter stats:', error)
      throw error
    }
  }
}

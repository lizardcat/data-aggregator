import axios from 'axios'
import { SpotifyStats } from '@/types'

const SPOTIFY_API = 'https://api.spotify.com/v1'

export class SpotifyClient {
  private clientId: string
  private clientSecret: string
  private refreshToken: string
  private accessToken: string | null = null

  constructor(clientId: string, clientSecret: string, refreshToken: string) {
    this.clientId = clientId
    this.clientSecret = clientSecret
    this.refreshToken = refreshToken
  }

  private async getAccessToken(): Promise<string> {
    if (this.accessToken) return this.accessToken

    const response = await axios.post(
      'https://accounts.spotify.com/api/token',
      new URLSearchParams({
        grant_type: 'refresh_token',
        refresh_token: this.refreshToken,
      }),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Authorization: `Basic ${Buffer.from(
            `${this.clientId}:${this.clientSecret}`
          ).toString('base64')}`,
        },
      }
    )

    this.accessToken = response.data.access_token
    return this.accessToken
  }

  private async fetch(endpoint: string) {
    const token = await this.getAccessToken()
    const response = await axios.get(`${SPOTIFY_API}${endpoint}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    return response.data
  }

  async getTopArtists(timeRange: 'short_term' | 'medium_term' | 'long_term' = 'medium_term') {
    const data = await this.fetch(`/me/top/artists?time_range=${timeRange}&limit=50`)
    return data.items.map((artist: any) => ({
      name: artist.name,
      playCount: artist.popularity,
      imageUrl: artist.images[0]?.url,
    }))
  }

  async getTopTracks(timeRange: 'short_term' | 'medium_term' | 'long_term' = 'medium_term') {
    const data = await this.fetch(`/me/top/tracks?time_range=${timeRange}&limit=50`)
    return data.items.map((track: any) => ({
      name: track.name,
      artist: track.artists[0].name,
      playCount: track.popularity,
      duration: track.duration_ms,
    }))
  }

  async getRecentlyPlayed() {
    const data = await this.fetch('/me/player/recently-played?limit=50')
    return data.items.map((item: any) => ({
      trackName: item.track.name,
      artist: item.track.artists[0].name,
      playedAt: item.played_at,
    }))
  }

  async getStats(): Promise<SpotifyStats> {
    try {
      const [topArtists, topTracks, recentlyPlayed] = await Promise.all([
        this.getTopArtists(),
        this.getTopTracks(),
        this.getRecentlyPlayed(),
      ])

      // Calculate total listening time from top tracks
      const listeningTime = topTracks.reduce(
        (sum: number, track: any) => sum + track.duration,
        0
      )

      // Extract genre breakdown from top artists (simplified)
      const genreBreakdown: Record<string, number> = {}
      topArtists.forEach((artist: any) => {
        // Note: Full genre data requires additional API calls
        // This is a simplified version
        genreBreakdown['Various'] = (genreBreakdown['Various'] || 0) + 1
      })

      return {
        id: `spotify-${Date.now()}`,
        topArtists,
        topTracks,
        listeningTime,
        genreBreakdown,
        recentlyPlayed,
        timestamp: new Date(),
      }
    } catch (error) {
      console.error('Error fetching Spotify stats:', error)
      throw error
    }
  }
}

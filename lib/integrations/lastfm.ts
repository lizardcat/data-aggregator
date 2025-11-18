import axios from 'axios'
import { LastFmStats } from '@/types'

const LASTFM_API = 'https://ws.audioscrobbler.com/2.0/'

export class LastFmClient {
  private apiKey: string
  private username: string

  constructor(apiKey: string, username: string) {
    this.apiKey = apiKey
    this.username = username
  }

  private async fetch(method: string, params: Record<string, string> = {}) {
    const response = await axios.get(LASTFM_API, {
      params: {
        method,
        user: this.username,
        api_key: this.apiKey,
        format: 'json',
        ...params,
      },
    })
    return response.data
  }

  async getUserInfo() {
    return this.fetch('user.getinfo')
  }

  async getTopArtists(period: string = 'overall', limit: number = 50) {
    const data = await this.fetch('user.gettopartists', {
      period,
      limit: limit.toString(),
    })
    return data.topartists?.artist || []
  }

  async getTopTracks(period: string = 'overall', limit: number = 50) {
    const data = await this.fetch('user.gettoptracks', {
      period,
      limit: limit.toString(),
    })
    return data.toptracks?.track || []
  }

  async getTopAlbums(period: string = 'overall', limit: number = 50) {
    const data = await this.fetch('user.gettopalbums', {
      period,
      limit: limit.toString(),
    })
    return data.topalbums?.album || []
  }

  async getRecentTracks(limit: number = 50) {
    const data = await this.fetch('user.getrecenttracks', {
      limit: limit.toString(),
    })
    return data.recenttracks?.track || []
  }

  async getStats(): Promise<LastFmStats> {
    try {
      const [userInfo, topArtists, topTracks, topAlbums, recentTracks] = await Promise.all([
        this.getUserInfo(),
        this.getTopArtists(),
        this.getTopTracks(),
        this.getTopAlbums(),
        this.getRecentTracks(),
      ])

      const totalScrobbles = parseInt(userInfo.user?.playcount || '0')

      const formattedTopArtists = topArtists.slice(0, 20).map((artist: any) => ({
        name: artist.name,
        playCount: parseInt(artist.playcount || '0'),
        imageUrl: artist.image?.find((img: any) => img.size === 'large')?.['#text'],
      }))

      const formattedTopTracks = topTracks.slice(0, 20).map((track: any) => ({
        name: track.name,
        artist: track.artist?.name || track.artist || 'Unknown',
        playCount: parseInt(track.playcount || '0'),
      }))

      const formattedTopAlbums = topAlbums.slice(0, 20).map((album: any) => ({
        name: album.name,
        artist: album.artist?.name || album.artist || 'Unknown',
        playCount: parseInt(album.playcount || '0'),
      }))

      const formattedRecentTracks = recentTracks.slice(0, 10).map((track: any) => ({
        name: track.name,
        artist: track.artist?.['#text'] || track.artist || 'Unknown',
        playedAt: track.date?.uts
          ? new Date(parseInt(track.date.uts) * 1000).toISOString()
          : new Date().toISOString(),
      }))

      return {
        id: `lastfm-${Date.now()}`,
        totalScrobbles,
        topArtists: formattedTopArtists,
        topTracks: formattedTopTracks,
        topAlbums: formattedTopAlbums,
        recentTracks: formattedRecentTracks,
        timestamp: new Date(),
      }
    } catch (error) {
      console.error('Error fetching Last.fm stats:', error)
      throw error
    }
  }
}

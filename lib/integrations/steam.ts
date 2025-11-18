import axios from 'axios'
import { SteamStats } from '@/types'

const STEAM_API = 'https://api.steampowered.com'

export class SteamClient {
  private apiKey: string
  private steamId: string

  constructor(apiKey: string, steamId: string) {
    this.apiKey = apiKey
    this.steamId = steamId
  }

  private async fetch(endpoint: string, params: Record<string, string> = {}) {
    const response = await axios.get(`${STEAM_API}${endpoint}`, {
      params: {
        key: this.apiKey,
        steamid: this.steamId,
        ...params,
      },
    })
    return response.data
  }

  async getOwnedGames() {
    const data = await this.fetch('/IPlayerService/GetOwnedGames/v1/', {
      include_appinfo: '1',
      include_played_free_games: '1',
    })
    return data.response?.games || []
  }

  async getRecentlyPlayedGames() {
    const data = await this.fetch('/IPlayerService/GetRecentlyPlayedGames/v1/', {
      count: '10',
    })
    return data.response?.games || []
  }

  async getPlayerAchievements(appId: string) {
    try {
      const data = await this.fetch('/ISteamUserStats/GetPlayerAchievements/v1/', {
        appid: appId,
      })
      return data.playerstats?.achievements || []
    } catch (error) {
      // Some games don't have achievements
      return []
    }
  }

  async getStats(): Promise<SteamStats> {
    try {
      const [ownedGames, recentGames] = await Promise.all([
        this.getOwnedGames(),
        this.getRecentlyPlayedGames(),
      ])

      // Calculate total playtime (in minutes)
      const totalPlaytime = ownedGames.reduce(
        (sum: number, game: any) => sum + (game.playtime_forever || 0),
        0
      )

      // Calculate recent playtime (last 2 weeks, in minutes)
      const recentPlaytime = recentGames.reduce(
        (sum: number, game: any) => sum + (game.playtime_2weeks || 0),
        0
      )

      // Get top games by playtime
      const sortedGames = [...ownedGames]
        .sort((a: any, b: any) => b.playtime_forever - a.playtime_forever)
        .slice(0, 10)

      const topGames = sortedGames.map((game: any) => ({
        name: game.name,
        playtime: game.playtime_forever,
        imageUrl: `https://cdn.cloudflare.steamstatic.com/steam/apps/${game.appid}/header.jpg`,
      }))

      // Get achievement stats for top game
      let achievementStats = {
        total: 0,
        unlocked: 0,
        percentage: 0,
      }

      if (sortedGames.length > 0) {
        const achievements = await this.getPlayerAchievements(sortedGames[0].appid.toString())
        achievementStats.total = achievements.length
        achievementStats.unlocked = achievements.filter((a: any) => a.achieved === 1).length
        achievementStats.percentage =
          achievementStats.total > 0
            ? (achievementStats.unlocked / achievementStats.total) * 100
            : 0
      }

      return {
        id: `steam-${Date.now()}`,
        totalGames: ownedGames.length,
        totalPlaytime,
        recentPlaytime,
        topGames,
        achievementStats,
        timestamp: new Date(),
      }
    } catch (error) {
      console.error('Error fetching Steam stats:', error)
      throw error
    }
  }
}

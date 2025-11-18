import axios from 'axios'
import { WakaTimeStats } from '@/types'

const WAKATIME_API = 'https://wakatime.com/api/v1'

export class WakaTimeClient {
  private apiKey: string

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  private async fetch(endpoint: string) {
    const response = await axios.get(`${WAKATIME_API}${endpoint}`, {
      headers: {
        Authorization: `Basic ${Buffer.from(this.apiKey).toString('base64')}`,
      },
    })
    return response.data
  }

  async getStats(): Promise<WakaTimeStats> {
    try {
      // Get stats for the last 7 days
      const summaries = await this.fetch('/users/current/summaries?range=last_7_days')
      const stats = await this.fetch('/users/current/stats/last_7_days')

      // Calculate total seconds
      const totalSeconds = stats.data.total_seconds || 0
      const dailyAverage = stats.data.daily_average || 0

      // Language breakdown
      const languageBreakdown: Record<string, number> = {}
      stats.data.languages?.forEach((lang: any) => {
        languageBreakdown[lang.name] = lang.total_seconds
      })

      // Editor breakdown
      const editorBreakdown: Record<string, number> = {}
      stats.data.editors?.forEach((editor: any) => {
        editorBreakdown[editor.name] = editor.total_seconds
      })

      // Project breakdown
      const projectBreakdown: Record<string, number> = {}
      stats.data.projects?.forEach((project: any) => {
        projectBreakdown[project.name] = project.total_seconds
      })

      // Find best day
      let bestDay = { date: '', totalSeconds: 0 }
      stats.data.days?.forEach((day: any) => {
        if (day.total_seconds > bestDay.totalSeconds) {
          bestDay = { date: day.date, totalSeconds: day.total_seconds }
        }
      })

      const topLanguage = stats.data.languages?.[0]?.name || 'Unknown'

      return {
        id: `wakatime-${Date.now()}`,
        totalSeconds,
        dailyAverage,
        languageBreakdown,
        editorBreakdown,
        projectBreakdown,
        bestDay,
        topLanguage,
        timestamp: new Date(),
      }
    } catch (error) {
      console.error('Error fetching WakaTime stats:', error)
      throw error
    }
  }
}

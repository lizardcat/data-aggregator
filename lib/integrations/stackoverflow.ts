import axios from 'axios'
import { StackOverflowStats } from '@/types'

const STACKOVERFLOW_API = 'https://api.stackexchange.com/2.3'

export class StackOverflowClient {
  private userId: string
  private apiKey?: string

  constructor(userId: string, apiKey?: string) {
    this.userId = userId
    this.apiKey = apiKey
  }

  private async fetch(endpoint: string, params: Record<string, string> = {}) {
    const allParams: Record<string, string> = {
      site: 'stackoverflow',
      ...params,
    }

    if (this.apiKey) {
      allParams.key = this.apiKey
    }

    const response = await axios.get(`${STACKOVERFLOW_API}${endpoint}`, {
      params: allParams,
    })

    return response.data
  }

  async getUserInfo() {
    const data = await this.fetch(`/users/${this.userId}`, {
      filter: 'withstring',
    })
    return data.items?.[0] || {}
  }

  async getUserTags() {
    const data = await this.fetch(`/users/${this.userId}/tags`, {
      pagesize: '20',
      sort: 'popular',
    })
    return data.items || []
  }

  async getUserQuestions() {
    const data = await this.fetch(`/users/${this.userId}/questions`, {
      pagesize: '100',
      sort: 'votes',
      filter: 'withbody',
    })
    return data.items || []
  }

  async getUserAnswers() {
    const data = await this.fetch(`/users/${this.userId}/answers`, {
      pagesize: '100',
      sort: 'votes',
      filter: 'withbody',
    })
    return data.items || []
  }

  async getUserActivity() {
    const data = await this.fetch(`/users/${this.userId}/timeline`, {
      pagesize: '20',
    })
    return data.items || []
  }

  async getStats(): Promise<StackOverflowStats> {
    try {
      const [userInfo, tags, questions, answers, activity] = await Promise.all([
        this.getUserInfo(),
        this.getUserTags(),
        this.getUserQuestions(),
        this.getUserAnswers(),
        this.getUserActivity(),
      ])

      const reputation = userInfo.reputation || 0
      const badges = {
        gold: userInfo.badge_counts?.gold || 0,
        silver: userInfo.badge_counts?.silver || 0,
        bronze: userInfo.badge_counts?.bronze || 0,
      }

      const questionCount = questions.length
      const answerCount = answers.length

      // Calculate accept rate
      const acceptedAnswers = answers.filter((a: any) => a.is_accepted).length
      const acceptRate = answerCount > 0 ? (acceptedAnswers / answerCount) * 100 : undefined

      // Get top tags
      const topTags = tags.slice(0, 10).map((tag: any) => ({
        name: tag.name,
        count: tag.count,
      }))

      // Get recent activity
      const recentActivity = activity.slice(0, 10).map((item: any) => {
        let type = 'activity'
        if (item.timeline_type === 'answered') type = 'answer'
        else if (item.timeline_type === 'asked') type = 'question'
        else if (item.timeline_type === 'commented') type = 'comment'
        else if (item.timeline_type === 'badge') type = 'badge'

        return {
          type,
          title: item.title || item.detail || 'Activity',
          score: item.post_id ? 0 : 0, // Score not available in timeline
          createdAt: new Date(item.creation_date * 1000).toISOString(),
        }
      })

      // Add top questions and answers to recent activity
      const topQuestions = questions.slice(0, 3).map((q: any) => ({
        type: 'question',
        title: q.title,
        score: q.score,
        createdAt: new Date(q.creation_date * 1000).toISOString(),
      }))

      const topAnswers = answers.slice(0, 3).map((a: any) => ({
        type: 'answer',
        title: a.title || 'Answer',
        score: a.score,
        createdAt: new Date(a.creation_date * 1000).toISOString(),
      }))

      const combinedActivity = [...topQuestions, ...topAnswers]
        .sort((a, b) => b.score - a.score)
        .slice(0, 10)

      return {
        id: `stackoverflow-${Date.now()}`,
        reputation,
        badges,
        questionCount,
        answerCount,
        acceptRate,
        topTags,
        recentActivity: combinedActivity,
        timestamp: new Date(),
      }
    } catch (error) {
      console.error('Error fetching Stack Overflow stats:', error)
      throw error
    }
  }
}

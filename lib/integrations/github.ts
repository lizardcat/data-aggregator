import axios from 'axios'
import { GitHubStats } from '@/types'

const GITHUB_API = 'https://api.github.com'

export class GitHubClient {
  private token: string
  private username: string

  constructor(token: string, username: string) {
    this.token = token
    this.username = username
  }

  private async fetchGraphQL(query: string) {
    const response = await axios.post(
      'https://api.github.com/graphql',
      { query },
      {
        headers: {
          Authorization: `Bearer ${this.token}`,
          'Content-Type': 'application/json',
        },
      }
    )
    return response.data
  }

  private async fetchREST(endpoint: string) {
    const response = await axios.get(`${GITHUB_API}${endpoint}`, {
      headers: {
        Authorization: `Bearer ${this.token}`,
        Accept: 'application/vnd.github.v3+json',
      },
    })
    return response.data
  }

  async getContributionGraph(): Promise<Array<{ date: string; count: number }>> {
    const query = `
      query {
        user(login: "${this.username}") {
          contributionsCollection {
            contributionCalendar {
              weeks {
                contributionDays {
                  date
                  contributionCount
                }
              }
            }
          }
        }
      }
    `

    const data = await this.fetchGraphQL(query)
    const weeks = data.data.user.contributionsCollection.contributionCalendar.weeks

    const contributions: Array<{ date: string; count: number }> = []
    weeks.forEach((week: any) => {
      week.contributionDays.forEach((day: any) => {
        contributions.push({
          date: day.date,
          count: day.contributionCount,
        })
      })
    })

    return contributions
  }

  async getUserRepos() {
    return this.fetchREST(`/users/${this.username}/repos?per_page=100&sort=updated`)
  }

  async getLanguageStats(repos: any[]) {
    const languageBreakdown: Record<string, number> = {}

    for (const repo of repos.slice(0, 20)) {
      try {
        const languages = await this.fetchREST(`/repos/${this.username}/${repo.name}/languages`)
        Object.entries(languages).forEach(([lang, bytes]) => {
          languageBreakdown[lang] = (languageBreakdown[lang] || 0) + (bytes as number)
        })
      } catch (error) {
        console.error(`Error fetching languages for ${repo.name}:`, error)
      }
    }

    return languageBreakdown
  }

  async getStats(): Promise<GitHubStats> {
    try {
      const repos = await this.getUserRepos()
      const contributions = await this.getContributionGraph()
      const languageBreakdown = await this.getLanguageStats(repos)

      const totalCommits = contributions.reduce((sum, day) => sum + day.count, 0)
      const totalStars = repos.reduce((sum: number, repo: any) => sum + repo.stargazers_count, 0)

      const topRepositories = repos
        .sort((a: any, b: any) => b.stargazers_count - a.stargazers_count)
        .slice(0, 10)
        .map((repo: any) => ({
          name: repo.name,
          stars: repo.stargazers_count,
          language: repo.language || 'Unknown',
        }))

      // Get PR and issue counts
      const searchPRs = await this.fetchREST(`/search/issues?q=author:${this.username}+type:pr`)
      const searchIssues = await this.fetchREST(`/search/issues?q=author:${this.username}+type:issue`)

      return {
        id: `github-${Date.now()}`,
        totalCommits,
        totalPRs: searchPRs.total_count || 0,
        totalIssues: searchIssues.total_count || 0,
        totalStars,
        languageBreakdown,
        contributionGraph: contributions,
        topRepositories,
        timestamp: new Date(),
      }
    } catch (error) {
      console.error('Error fetching GitHub stats:', error)
      throw error
    }
  }
}

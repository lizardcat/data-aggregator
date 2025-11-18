import { AggregatedData } from '@/types'

export interface Correlation {
  metric1: string
  metric2: string
  correlation: number
  insight: string
}

export class CorrelationFinder {
  findCorrelations(historicalData: AggregatedData[]): Correlation[] {
    const correlations: Correlation[] = []

    if (historicalData.length < 2) {
      return correlations
    }

    // Extract time series data
    const githubCommits = historicalData
      .filter((d) => d.github)
      .map((d) => d.github!.totalCommits)

    const spotifyListeningTime = historicalData
      .filter((d) => d.spotify)
      .map((d) => d.spotify!.listeningTime)

    const twitterEngagement = historicalData
      .filter((d) => d.twitter)
      .map((d) => d.twitter!.engagementRate)

    // Calculate correlations
    if (githubCommits.length >= 2 && spotifyListeningTime.length >= 2) {
      const corr = this.calculateCorrelation(
        githubCommits.slice(0, Math.min(githubCommits.length, spotifyListeningTime.length)),
        spotifyListeningTime.slice(0, Math.min(githubCommits.length, spotifyListeningTime.length))
      )

      if (Math.abs(corr) > 0.3) {
        correlations.push({
          metric1: 'GitHub Commits',
          metric2: 'Spotify Listening Time',
          correlation: corr,
          insight: this.generateInsight('coding activity', 'music listening', corr),
        })
      }
    }

    if (githubCommits.length >= 2 && twitterEngagement.length >= 2) {
      const corr = this.calculateCorrelation(
        githubCommits.slice(0, Math.min(githubCommits.length, twitterEngagement.length)),
        twitterEngagement.slice(0, Math.min(githubCommits.length, twitterEngagement.length))
      )

      if (Math.abs(corr) > 0.3) {
        correlations.push({
          metric1: 'GitHub Commits',
          metric2: 'Twitter Engagement',
          correlation: corr,
          insight: this.generateInsight('coding activity', 'social engagement', corr),
        })
      }
    }

    if (spotifyListeningTime.length >= 2 && twitterEngagement.length >= 2) {
      const corr = this.calculateCorrelation(
        spotifyListeningTime.slice(0, Math.min(spotifyListeningTime.length, twitterEngagement.length)),
        twitterEngagement.slice(0, Math.min(spotifyListeningTime.length, twitterEngagement.length))
      )

      if (Math.abs(corr) > 0.3) {
        correlations.push({
          metric1: 'Spotify Listening Time',
          metric2: 'Twitter Engagement',
          correlation: corr,
          insight: this.generateInsight('music listening', 'social engagement', corr),
        })
      }
    }

    return correlations
  }

  private calculateCorrelation(x: number[], y: number[]): number {
    const n = Math.min(x.length, y.length)
    if (n === 0) return 0

    const meanX = x.reduce((a, b) => a + b, 0) / n
    const meanY = y.reduce((a, b) => a + b, 0) / n

    let numerator = 0
    let sumXSquared = 0
    let sumYSquared = 0

    for (let i = 0; i < n; i++) {
      const diffX = x[i] - meanX
      const diffY = y[i] - meanY
      numerator += diffX * diffY
      sumXSquared += diffX * diffX
      sumYSquared += diffY * diffY
    }

    const denominator = Math.sqrt(sumXSquared * sumYSquared)
    return denominator === 0 ? 0 : numerator / denominator
  }

  private generateInsight(activity1: string, activity2: string, correlation: number): string {
    const strength = Math.abs(correlation)
    const direction = correlation > 0 ? 'increases' : 'decreases'

    if (strength > 0.7) {
      return `Strong correlation: Your ${activity1} ${direction} significantly with ${activity2}.`
    } else if (strength > 0.5) {
      return `Moderate correlation: Your ${activity1} tends to ${direction === 'increases' ? 'increase' : 'decrease'} when ${activity2} is higher.`
    } else {
      return `Weak correlation: There's a slight relationship between your ${activity1} and ${activity2}.`
    }
  }
}

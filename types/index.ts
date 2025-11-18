export interface GitHubStats {
  id: string
  totalCommits: number
  totalPRs: number
  totalIssues: number
  totalStars: number
  languageBreakdown: Record<string, number>
  contributionGraph: Array<{
    date: string
    count: number
  }>
  topRepositories: Array<{
    name: string
    stars: number
    language: string
  }>
  timestamp: Date
}

export interface SpotifyStats {
  id: string
  topArtists: Array<{
    name: string
    playCount: number
    imageUrl?: string
  }>
  topTracks: Array<{
    name: string
    artist: string
    playCount: number
    duration: number
  }>
  listeningTime: number
  genreBreakdown: Record<string, number>
  recentlyPlayed: Array<{
    trackName: string
    artist: string
    playedAt: string
  }>
  timestamp: Date
}

export interface TwitterStats {
  id: string
  totalTweets: number
  totalLikes: number
  totalRetweets: number
  followerCount: number
  followingCount: number
  engagementRate: number
  topTweets: Array<{
    text: string
    likes: number
    retweets: number
    createdAt: string
  }>
  timestamp: Date
}

export interface AggregatedData {
  github?: GitHubStats
  spotify?: SpotifyStats
  twitter?: TwitterStats
  lastUpdated: Date
}

export type TimeRange = 'week' | 'month' | 'year' | 'all'

export type DataSource = 'github' | 'spotify' | 'twitter'

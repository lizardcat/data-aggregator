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

export interface WakaTimeStats {
  id: string
  totalSeconds: number
  dailyAverage: number
  languageBreakdown: Record<string, number>
  editorBreakdown: Record<string, number>
  projectBreakdown: Record<string, number>
  bestDay: {
    date: string
    totalSeconds: number
  }
  topLanguage: string
  timestamp: Date
}

export interface GoodreadsStats {
  id: string
  booksRead: number
  pagesRead: number
  averageRating: number
  currentlyReading: number
  toRead: number
  topBooks: Array<{
    title: string
    author: string
    rating: number
    dateRead?: string
  }>
  yearlyGoal?: {
    target: number
    current: number
    percentage: number
  }
  timestamp: Date
}

export interface SteamStats {
  id: string
  totalGames: number
  totalPlaytime: number
  recentPlaytime: number
  topGames: Array<{
    name: string
    playtime: number
    imageUrl: string
  }>
  achievementStats: {
    total: number
    unlocked: number
    percentage: number
  }
  timestamp: Date
}

export interface LastFmStats {
  id: string
  totalScrobbles: number
  topArtists: Array<{
    name: string
    playCount: number
    imageUrl?: string
  }>
  topTracks: Array<{
    name: string
    artist: string
    playCount: number
  }>
  topAlbums: Array<{
    name: string
    artist: string
    playCount: number
  }>
  recentTracks: Array<{
    name: string
    artist: string
    playedAt: string
  }>
  timestamp: Date
}

export interface StackOverflowStats {
  id: string
  reputation: number
  badges: {
    gold: number
    silver: number
    bronze: number
  }
  questionCount: number
  answerCount: number
  acceptRate?: number
  topTags: Array<{
    name: string
    count: number
  }>
  recentActivity: Array<{
    type: string
    title: string
    score: number
    createdAt: string
  }>
  timestamp: Date
}

export interface AggregatedData {
  github?: GitHubStats
  spotify?: SpotifyStats
  twitter?: TwitterStats
  wakatime?: WakaTimeStats
  goodreads?: GoodreadsStats
  steam?: SteamStats
  lastfm?: LastFmStats
  stackoverflow?: StackOverflowStats
  lastUpdated: Date
}

export type TimeRange = 'week' | 'month' | 'year' | 'all'

export type DataSource = 'github' | 'spotify' | 'twitter' | 'wakatime' | 'goodreads' | 'steam' | 'lastfm' | 'stackoverflow'

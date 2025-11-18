# Personal Data Aggregator

A unified analytics dashboard that aggregates data from multiple APIs (GitHub, Spotify, Twitter/X, WakaTime, Goodreads, Steam, Last.fm, Stack Overflow) to provide comprehensive insights into your digital life.

## Features

- **Multi-Platform Integration**: Pull data from 8 different platforms:
  - **GitHub**: Commits, PRs, issues, stars, language breakdown
  - **WakaTime**: Coding time, languages, editors, projects
  - **Stack Overflow**: Reputation, badges, questions, answers
  - **Spotify**: Listening time, top artists, tracks
  - **Last.fm**: Scrobbles, top artists, tracks, albums
  - **Goodreads**: Books read, pages, ratings
  - **Twitter/X**: Tweets, engagement, followers
  - **Steam**: Games, playtime, achievements
- **Beautiful Dashboard**: Card-based layout with interactive charts and visualizations
- **Time Range Filtering**: View data from last week, month, year, or all time
- **Automated Data Fetching**: Scheduled jobs to periodically fetch and store data
- **Correlation Finder**: Discover relationships between different metrics
- **Historical Data**: SQLite database stores historical data for trend analysis
- **Real-time Sync**: Manual sync button to fetch latest data on-demand

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: SQLite (development) / PostgreSQL (production)
- **Charts**: Recharts
- **APIs**: GitHub, WakaTime, Stack Overflow, Spotify, Last.fm, Goodreads, Twitter, Steam

## Project Structure

```
personal-data-aggregator/
├── app/                      # Next.js 14 app directory
│   ├── api/                 # API routes
│   │   ├── data/           # Data retrieval endpoints
│   │   ├── sync/           # Data synchronization endpoints
│   │   └── insights/       # Correlation insights endpoints
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── components/              # React components
│   ├── cards/              # Platform-specific cards
│   │   ├── GitHubCard.tsx
│   │   ├── SpotifyCard.tsx
│   │   └── TwitterCard.tsx
│   ├── Dashboard.tsx       # Main dashboard component
│   ├── TimeRangeSelector.tsx
│   └── SyncButton.tsx
├── lib/                     # Utility libraries
│   ├── integrations/       # API client integrations
│   │   ├── github.ts
│   │   ├── spotify.ts
│   │   └── twitter.ts
│   ├── correlation-finder.ts
│   ├── data-fetcher.ts
│   └── prisma.ts
├── prisma/                  # Database schema
│   └── schema.prisma
├── scripts/                 # Utility scripts
│   ├── fetch-all-data.ts   # Manual data fetch script
│   └── scheduled-sync.ts   # Scheduled sync service
└── types/                   # TypeScript type definitions
    └── index.ts
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- API credentials for:
  - GitHub Personal Access Token
  - Spotify Client ID, Secret, and Refresh Token
  - Twitter API Keys and Access Tokens

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd data-aggregator
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Edit `.env` and add your API credentials:
```env
# GitHub API
GITHUB_TOKEN=your_github_personal_access_token
GITHUB_USERNAME=your_github_username

# Spotify API
SPOTIFY_CLIENT_ID=your_spotify_client_id
SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
SPOTIFY_REFRESH_TOKEN=your_spotify_refresh_token

# Twitter/X API
TWITTER_API_KEY=your_twitter_api_key
TWITTER_API_SECRET=your_twitter_api_secret
TWITTER_ACCESS_TOKEN=your_twitter_access_token
TWITTER_ACCESS_SECRET=your_twitter_access_secret

# Database
DATABASE_URL="file:./dev.db"
```

5. Initialize the database:
```bash
npm run db:push
```

6. Fetch initial data:
```bash
npm run fetch:all
```

7. Start the development server:
```bash
npm run dev
```

8. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Credentials Setup

### GitHub

1. Go to [GitHub Settings > Developer settings > Personal access tokens](https://github.com/settings/tokens)
2. Click "Generate new token (classic)"
3. Select scopes: `repo`, `read:user`, `user:email`
4. Copy the token to your `.env` file

### Spotify

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Create a new app
3. Copy Client ID and Client Secret
4. To get a refresh token:
   - Use the [Spotify OAuth flow](https://developer.spotify.com/documentation/web-api/tutorials/code-flow)
   - Or use a tool like [spotify-refresh-token-generator](https://github.com/benwtr/spotify-refresh-token)
5. Add credentials to your `.env` file

### Twitter/X

1. Go to [Twitter Developer Portal](https://developer.twitter.com/en/portal/dashboard)
2. Create a new project and app
3. Generate API keys and access tokens
4. Ensure you have "Read" permissions
5. Add credentials to your `.env` file

### WakaTime

1. Go to [WakaTime Settings](https://wakatime.com/settings/account)
2. Copy your Secret API Key
3. Add to your `.env` file as `WAKATIME_API_KEY`

### Goodreads

**Note**: Goodreads has restricted new API key applications. This integration only works if you already have an API key.

1. If you have an existing API key, find it at [Goodreads API Keys](https://www.goodreads.com/api/keys)
2. Your User ID can be found in your Goodreads profile URL
3. Add both to your `.env` file

### Steam

1. Go to [Steam Web API Key](https://steamcommunity.com/dev/apikey)
2. Register for an API key (requires Steam account)
3. Find your Steam ID 64 at [SteamID.io](https://steamid.io/) by entering your profile URL
4. Add both to your `.env` file

### Last.fm

1. Go to [Last.fm API Account](https://www.last.fm/api/account/create)
2. Create an API account
3. Copy your API Key
4. Your username is your Last.fm profile username
5. Add both to your `.env` file

### Stack Overflow

1. Find your Stack Overflow User ID from your profile URL (e.g., `https://stackoverflow.com/users/YOUR_ID/username`)
2. (Optional) Get an API key at [Stack Apps](https://stackapps.com/apps/oauth/register) for higher rate limits
3. Add to your `.env` file

## Usage

### Manual Data Sync

Sync all data sources at once:
```bash
npm run fetch:all
```

Or use the "Sync All Data" button in the dashboard.

### Scheduled Sync Service

Run a scheduled job that fetches data every hour:
```bash
npx tsx scripts/scheduled-sync.ts
```

### View Database

Open Prisma Studio to view and edit database records:
```bash
npm run db:studio
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push database schema changes
- `npm run db:studio` - Open Prisma Studio
- `npm run fetch:all` - Manually fetch all data

## Features in Detail

### Dashboard Cards

Each platform has its own card showing:

**GitHub:**
- Total commits, stars, PRs, and issues
- Language breakdown (pie chart)
- Top repositories with star counts

**Spotify:**
- Total listening time
- Top artists (bar chart)
- Top tracks and recently played songs

**Twitter/X:**
- Tweet, like, and retweet counts
- Follower/following counts
- Engagement rate
- Top performing tweets

### Time Range Filtering

View your data across different time periods:
- Last Week
- Last Month
- Last Year
- All Time

### Correlation Finder

The correlation finder analyzes relationships between metrics:
- GitHub commits vs Spotify listening time
- Coding activity vs social engagement
- Music listening patterns vs productivity

Access via `/api/insights` endpoint.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

**Note:** For production, consider switching to PostgreSQL instead of SQLite.

### Other Platforms

The app can be deployed to any Node.js hosting platform that supports Next.js.

## Future Enhancements

- OAuth authentication for easier API setup
- More data sources (YouTube, Fitbit, Goodreads, Steam, etc.)
- Year-end "wrapped" style summaries
- Goal tracking and progress visualization
- Data export (JSON/CSV)
- Shareable stat cards for social media
- Email digests with weekly summaries
- Advanced correlations and AI-powered insights

## Troubleshooting

### Database errors
If you encounter database errors, try resetting the database:
```bash
rm prisma/dev.db
npm run db:push
npm run fetch:all
```

### API rate limits
Each API has rate limits. If you hit them:
- GitHub: 5,000 requests/hour (authenticated)
- Spotify: Varies by endpoint
- Twitter: Depends on your API tier

Consider adjusting the scheduled sync frequency if needed.

### Missing data
If some cards don't appear:
- Verify API credentials in `.env`
- Check console for error messages
- Ensure you've run `npm run fetch:all`

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

## Acknowledgments

- GitHub GraphQL API
- Spotify Web API
- Twitter API v2
- Next.js and the React ecosystem

'use client'

import { useEffect, useState } from 'react'
import { AggregatedData, TimeRange } from '@/types'
import TimeRangeSelector from './TimeRangeSelector'
import GitHubCard from './cards/GitHubCard'
import SpotifyCard from './cards/SpotifyCard'
import TwitterCard from './cards/TwitterCard'
import WakaTimeCard from './cards/WakaTimeCard'
import GoodreadsCard from './cards/GoodreadsCard'
import SteamCard from './cards/SteamCard'
import LastFmCard from './cards/LastFmCard'
import StackOverflowCard from './cards/StackOverflowCard'
import SyncButton from './SyncButton'
import { RefreshCw } from 'lucide-react'

export default function Dashboard() {
  const [data, setData] = useState<AggregatedData | null>(null)
  const [timeRange, setTimeRange] = useState<TimeRange>('month')
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/data?timeRange=${timeRange}`)
      const result = await response.json()
      setData(result)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [timeRange])

  if (loading && !data) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <RefreshCw className="animate-spin h-8 w-8 text-slate-600" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <TimeRangeSelector value={timeRange} onChange={setTimeRange} />
        <SyncButton onSync={fetchData} />
      </div>

      {!data?.github && !data?.spotify && !data?.twitter && !data?.wakatime && !data?.goodreads && !data?.steam && !data?.lastfm && !data?.stackoverflow && (
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-8 text-center">
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
            No data available
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            Configure your API credentials in the .env file and sync data to get started.
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-500">
            Copy .env.example to .env and add your API keys
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {data?.github && <GitHubCard data={data.github} />}
        {data?.wakatime && <WakaTimeCard data={data.wakatime} />}
        {data?.stackoverflow && <StackOverflowCard data={data.stackoverflow} />}
        {data?.spotify && <SpotifyCard data={data.spotify} />}
        {data?.lastfm && <LastFmCard data={data.lastfm} />}
        {data?.goodreads && <GoodreadsCard data={data.goodreads} />}
        {data?.twitter && <TwitterCard data={data.twitter} />}
        {data?.steam && <SteamCard data={data.steam} />}
      </div>
    </div>
  )
}

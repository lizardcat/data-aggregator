'use client'

import { SpotifyStats } from '@/types'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { Music, Clock } from 'lucide-react'

interface SpotifyCardProps {
  data: SpotifyStats
}

export default function SpotifyCard({ data }: SpotifyCardProps) {
  const topArtistsData = data.topArtists.slice(0, 10).map((artist) => ({
    name: artist.name.length > 15 ? artist.name.substring(0, 15) + '...' : artist.name,
    value: artist.playCount,
  }))

  const listeningHours = Math.floor(data.listeningTime / 1000 / 60 / 60)
  const listeningMinutes = Math.floor((data.listeningTime / 1000 / 60) % 60)

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Music className="h-6 w-6 text-green-500" />
          Spotify
        </h2>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-green-700 dark:text-green-400 mb-1">
            <Clock className="h-4 w-4" />
            <span className="text-sm">Listening Time</span>
          </div>
          <div className="text-2xl font-bold text-green-900 dark:text-green-300">
            {listeningHours}h {listeningMinutes}m
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-purple-700 dark:text-purple-400 mb-1">
            <Music className="h-4 w-4" />
            <span className="text-sm">Top Tracks</span>
          </div>
          <div className="text-2xl font-bold text-purple-900 dark:text-purple-300">
            {data.topTracks.length}
          </div>
        </div>
      </div>

      {/* Top Artists Chart */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
          Top Artists
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={topArtistsData}>
            <XAxis
              dataKey="name"
              angle={-45}
              textAnchor="end"
              height={100}
              tick={{ fontSize: 12 }}
            />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#1DB954" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Top Tracks */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
          Top Tracks
        </h3>
        <div className="space-y-2">
          {data.topTracks.slice(0, 5).map((track, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-slate-50 dark:bg-slate-700 rounded p-3"
            >
              <div className="flex-1 min-w-0">
                <div className="font-medium text-slate-900 dark:text-white truncate">
                  {track.name}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400 truncate">
                  {track.artist}
                </div>
              </div>
              <div className="text-sm text-green-600 dark:text-green-400 font-semibold ml-2">
                #{index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recently Played */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
          Recently Played
        </h3>
        <div className="space-y-1">
          {data.recentlyPlayed.slice(0, 3).map((item, index) => (
            <div
              key={index}
              className="text-sm bg-slate-50 dark:bg-slate-700 rounded p-2"
            >
              <span className="text-slate-900 dark:text-white font-medium">
                {item.trackName}
              </span>
              <span className="text-slate-600 dark:text-slate-400"> - {item.artist}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

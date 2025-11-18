'use client'

import { LastFmStats } from '@/types'
import { Music, Disc, Headphones } from 'lucide-react'

interface LastFmCardProps {
  data: LastFmStats
}

export default function LastFmCard({ data }: LastFmCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Headphones className="h-6 w-6 text-red-500" />
          Last.fm
        </h2>
      </div>

      {/* Total Scrobbles */}
      <div className="bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 rounded-lg p-4">
        <div className="text-sm text-red-700 dark:text-red-400 mb-1">Total Scrobbles</div>
        <div className="text-3xl font-bold text-red-900 dark:text-red-300">
          {data.totalScrobbles.toLocaleString()}
        </div>
      </div>

      {/* Top Artists */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
          Top Artists
        </h3>
        <div className="space-y-2">
          {data.topArtists.slice(0, 5).map((artist, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-slate-50 dark:bg-slate-700 rounded p-3"
            >
              <div className="flex items-center gap-3">
                <div className="text-lg font-bold text-slate-400 dark:text-slate-500 w-6">
                  #{index + 1}
                </div>
                <div>
                  <div className="font-medium text-slate-900 dark:text-white">
                    {artist.name}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    {artist.playCount.toLocaleString()} plays
                  </div>
                </div>
              </div>
              <Music className="h-5 w-5 text-red-500" />
            </div>
          ))}
        </div>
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
              className="bg-slate-50 dark:bg-slate-700 rounded p-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-slate-900 dark:text-white truncate">
                    {track.name}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400 truncate">
                    {track.artist}
                  </div>
                </div>
                <div className="text-sm font-semibold text-red-600 dark:text-red-400 ml-2">
                  {track.playCount}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Albums */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
          Top Albums
        </h3>
        <div className="space-y-2">
          {data.topAlbums.slice(0, 3).map((album, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded p-3"
            >
              <div className="flex items-center gap-2">
                <Disc className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-purple-900 dark:text-purple-300 truncate">
                    {album.name}
                  </div>
                  <div className="text-sm text-purple-700 dark:text-purple-400 truncate">
                    {album.artist}
                  </div>
                </div>
                <div className="text-sm font-semibold text-purple-800 dark:text-purple-300">
                  {album.playCount}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

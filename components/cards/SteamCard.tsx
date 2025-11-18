'use client'

import { SteamStats } from '@/types'
import { Gamepad2, Trophy, Clock } from 'lucide-react'
import Image from 'next/image'

interface SteamCardProps {
  data: SteamStats
}

export default function SteamCard({ data }: SteamCardProps) {
  const totalHours = Math.floor(data.totalPlaytime / 60)
  const recentHours = Math.floor(data.recentPlaytime / 60)

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Gamepad2 className="h-6 w-6 text-indigo-500" />
          Steam
        </h2>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/20 dark:to-indigo-800/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-400 mb-1">
            <Gamepad2 className="h-4 w-4" />
            <span className="text-sm">Total Games</span>
          </div>
          <div className="text-2xl font-bold text-indigo-900 dark:text-indigo-300">
            {data.totalGames}
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-purple-700 dark:text-purple-400 mb-1">
            <Clock className="h-4 w-4" />
            <span className="text-sm">Total Playtime</span>
          </div>
          <div className="text-2xl font-bold text-purple-900 dark:text-purple-300">
            {totalHours}h
          </div>
        </div>

        <div className="bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-pink-700 dark:text-pink-400 mb-1">
            <Clock className="h-4 w-4" />
            <span className="text-sm">Recent (2 Weeks)</span>
          </div>
          <div className="text-2xl font-bold text-pink-900 dark:text-pink-300">
            {recentHours}h
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-yellow-700 dark:text-yellow-400 mb-1">
            <Trophy className="h-4 w-4" />
            <span className="text-sm">Achievements</span>
          </div>
          <div className="text-2xl font-bold text-yellow-900 dark:text-yellow-300">
            {data.achievementStats.percentage.toFixed(0)}%
          </div>
        </div>
      </div>

      {/* Top Games */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
          Most Played Games
        </h3>
        <div className="space-y-3">
          {data.topGames.slice(0, 5).map((game, index) => (
            <div
              key={index}
              className="bg-slate-50 dark:bg-slate-700 rounded-lg p-3 flex items-center gap-3"
            >
              <div className="relative w-16 h-16 flex-shrink-0 rounded overflow-hidden bg-slate-200 dark:bg-slate-600">
                <Image
                  src={game.imageUrl}
                  alt={game.name}
                  fill
                  className="object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-slate-900 dark:text-white truncate">
                  {game.name}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {Math.floor(game.playtime / 60)} hours played
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

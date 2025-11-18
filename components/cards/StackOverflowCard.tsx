'use client'

import { StackOverflowStats } from '@/types'
import { Award, MessageSquare, HelpCircle, CheckCircle } from 'lucide-react'

interface StackOverflowCardProps {
  data: StackOverflowStats
}

export default function StackOverflowCard({ data }: StackOverflowCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <MessageSquare className="h-6 w-6 text-orange-500" />
          Stack Overflow
        </h2>
      </div>

      {/* Reputation */}
      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-lg p-4">
        <div className="text-sm text-orange-700 dark:text-orange-400 mb-1">Reputation</div>
        <div className="text-3xl font-bold text-orange-900 dark:text-orange-300">
          {data.reputation.toLocaleString()}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 mb-1">
            <HelpCircle className="h-4 w-4" />
            <span className="text-sm">Questions</span>
          </div>
          <div className="text-2xl font-bold text-blue-900 dark:text-blue-300">
            {data.questionCount}
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-green-700 dark:text-green-400 mb-1">
            <CheckCircle className="h-4 w-4" />
            <span className="text-sm">Answers</span>
          </div>
          <div className="text-2xl font-bold text-green-900 dark:text-green-300">
            {data.answerCount}
          </div>
        </div>
      </div>

      {/* Badges */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
          Badges
        </h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-lg p-3">
            <Award className="h-6 w-6 text-yellow-600 dark:text-yellow-400 mx-auto mb-1" />
            <div className="text-xl font-bold text-yellow-900 dark:text-yellow-300">
              {data.badges.gold}
            </div>
            <div className="text-xs text-yellow-700 dark:text-yellow-400">Gold</div>
          </div>
          <div className="text-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700/20 dark:to-gray-600/20 rounded-lg p-3">
            <Award className="h-6 w-6 text-gray-600 dark:text-gray-400 mx-auto mb-1" />
            <div className="text-xl font-bold text-gray-900 dark:text-gray-300">
              {data.badges.silver}
            </div>
            <div className="text-xs text-gray-700 dark:text-gray-400">Silver</div>
          </div>
          <div className="text-center bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20 rounded-lg p-3">
            <Award className="h-6 w-6 text-amber-700 dark:text-amber-500 mx-auto mb-1" />
            <div className="text-xl font-bold text-amber-900 dark:text-amber-300">
              {data.badges.bronze}
            </div>
            <div className="text-xs text-amber-700 dark:text-amber-400">Bronze</div>
          </div>
        </div>
      </div>

      {/* Top Tags */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
          Top Tags
        </h3>
        <div className="flex flex-wrap gap-2">
          {data.topTags.slice(0, 10).map((tag, index) => (
            <div
              key={index}
              className="bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full text-sm"
            >
              <span className="font-medium text-slate-900 dark:text-white">{tag.name}</span>
              <span className="text-slate-600 dark:text-slate-400 ml-1">({tag.count})</span>
            </div>
          ))}
        </div>
      </div>

      {/* Accept Rate */}
      {data.acceptRate !== undefined && (
        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
          <div className="text-sm text-green-700 dark:text-green-400 mb-1">
            Answer Accept Rate
          </div>
          <div className="text-2xl font-bold text-green-900 dark:text-green-300">
            {data.acceptRate.toFixed(1)}%
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
          Recent Activity
        </h3>
        <div className="space-y-2">
          {data.recentActivity.slice(0, 5).map((activity, index) => (
            <div
              key={index}
              className="bg-slate-50 dark:bg-slate-700 rounded p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                    {activity.type}
                  </div>
                  <div className="text-sm text-slate-900 dark:text-white line-clamp-2">
                    {activity.title}
                  </div>
                </div>
                {activity.score > 0 && (
                  <div className="text-sm font-semibold text-orange-600 dark:text-orange-400">
                    +{activity.score}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

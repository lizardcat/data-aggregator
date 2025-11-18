'use client'

import { TwitterStats } from '@/types'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { Twitter, Heart, Repeat2, Users } from 'lucide-react'

interface TwitterCardProps {
  data: TwitterStats
}

export default function TwitterCard({ data }: TwitterCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Twitter className="h-6 w-6 text-blue-400" />
          Twitter
        </h2>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 mb-1">
            <Twitter className="h-4 w-4" />
            <span className="text-sm">Tweets</span>
          </div>
          <div className="text-2xl font-bold text-blue-900 dark:text-blue-300">
            {data.totalTweets.toLocaleString()}
          </div>
        </div>

        <div className="bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-pink-700 dark:text-pink-400 mb-1">
            <Heart className="h-4 w-4" />
            <span className="text-sm">Likes</span>
          </div>
          <div className="text-2xl font-bold text-pink-900 dark:text-pink-300">
            {data.totalLikes.toLocaleString()}
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-green-700 dark:text-green-400 mb-1">
            <Repeat2 className="h-4 w-4" />
            <span className="text-sm">Retweets</span>
          </div>
          <div className="text-2xl font-bold text-green-900 dark:text-green-300">
            {data.totalRetweets.toLocaleString()}
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-purple-700 dark:text-purple-400 mb-1">
            <Users className="h-4 w-4" />
            <span className="text-sm">Followers</span>
          </div>
          <div className="text-2xl font-bold text-purple-900 dark:text-purple-300">
            {data.followerCount.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Engagement Rate */}
      <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4">
        <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">
          Engagement Rate
        </div>
        <div className="text-3xl font-bold text-slate-900 dark:text-white">
          {data.engagementRate.toFixed(2)}%
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-500 mt-1">
          (Likes + Retweets) / Followers
        </div>
      </div>

      {/* Top Tweets */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
          Top Performing Tweets
        </h3>
        <div className="space-y-3">
          {data.topTweets.slice(0, 5).map((tweet, index) => (
            <div
              key={index}
              className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4"
            >
              <p className="text-sm text-slate-900 dark:text-white mb-2 line-clamp-2">
                {tweet.text}
              </p>
              <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-1">
                  <Heart className="h-3 w-3" />
                  {tweet.likes}
                </div>
                <div className="flex items-center gap-1">
                  <Repeat2 className="h-3 w-3" />
                  {tweet.retweets}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Follower Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {data.followerCount.toLocaleString()}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400">Followers</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {data.followingCount.toLocaleString()}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400">Following</div>
        </div>
      </div>
    </div>
  )
}

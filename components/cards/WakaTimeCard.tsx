'use client'

import { WakaTimeStats } from '@/types'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { Code, Clock, Calendar } from 'lucide-react'

interface WakaTimeCardProps {
  data: WakaTimeStats
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

export default function WakaTimeCard({ data }: WakaTimeCardProps) {
  const languageData = Object.entries(data.languageBreakdown)
    .map(([name, value]) => ({ name, value: Math.round(value / 3600) }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5)

  const hours = Math.floor(data.totalSeconds / 3600)
  const dailyHours = Math.floor(data.dailyAverage / 3600)
  const dailyMinutes = Math.floor((data.dailyAverage % 3600) / 60)

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Code className="h-6 w-6 text-blue-500" />
          WakaTime
        </h2>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 mb-1">
            <Clock className="h-4 w-4" />
            <span className="text-sm">Total Time</span>
          </div>
          <div className="text-2xl font-bold text-blue-900 dark:text-blue-300">
            {hours}h
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-green-700 dark:text-green-400 mb-1">
            <Calendar className="h-4 w-4" />
            <span className="text-sm">Daily Average</span>
          </div>
          <div className="text-2xl font-bold text-green-900 dark:text-green-300">
            {dailyHours}h {dailyMinutes}m
          </div>
        </div>
      </div>

      {/* Top Language */}
      <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4">
        <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Top Language</div>
        <div className="text-2xl font-bold text-slate-900 dark:text-white">
          {data.topLanguage}
        </div>
      </div>

      {/* Language Breakdown */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
          Languages (Hours)
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={languageData}>
            <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} tick={{ fontSize: 12 }} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#3B82F6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Best Day */}
      {data.bestDay.totalSeconds > 0 && (
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-4">
          <div className="text-sm text-purple-700 dark:text-purple-400 mb-1">Best Day</div>
          <div className="flex items-center justify-between">
            <div className="text-lg font-bold text-purple-900 dark:text-purple-300">
              {new Date(data.bestDay.date).toLocaleDateString()}
            </div>
            <div className="text-lg font-bold text-pink-900 dark:text-pink-300">
              {Math.floor(data.bestDay.totalSeconds / 3600)}h {Math.floor((data.bestDay.totalSeconds % 3600) / 60)}m
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

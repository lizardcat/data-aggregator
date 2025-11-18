'use client'

import { GitHubStats } from '@/types'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { GitBranch, Star, GitPullRequest, AlertCircle } from 'lucide-react'

interface GitHubCardProps {
  data: GitHubStats
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D']

export default function GitHubCard({ data }: GitHubCardProps) {
  const languageData = Object.entries(data.languageBreakdown)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6)

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <GitBranch className="h-6 w-6" />
          GitHub
        </h2>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-1">
            <GitBranch className="h-4 w-4" />
            <span className="text-sm">Commits</span>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {data.totalCommits.toLocaleString()}
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-1">
            <Star className="h-4 w-4" />
            <span className="text-sm">Stars</span>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {data.totalStars.toLocaleString()}
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-1">
            <GitPullRequest className="h-4 w-4" />
            <span className="text-sm">Pull Requests</span>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {data.totalPRs.toLocaleString()}
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-1">
            <AlertCircle className="h-4 w-4" />
            <span className="text-sm">Issues</span>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {data.totalIssues.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Language Breakdown */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
          Language Breakdown
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={languageData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label={(entry) => entry.name}
            >
              {languageData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Top Repositories */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
          Top Repositories
        </h3>
        <div className="space-y-2">
          {data.topRepositories.slice(0, 5).map((repo, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-slate-50 dark:bg-slate-700 rounded p-3"
            >
              <div>
                <div className="font-medium text-slate-900 dark:text-white">{repo.name}</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">{repo.language}</div>
              </div>
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="h-4 w-4 fill-current" />
                <span className="font-semibold">{repo.stars}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

'use client'

import { GoodreadsStats } from '@/types'
import { Book, BookOpen, Star } from 'lucide-react'

interface GoodreadsCardProps {
  data: GoodreadsStats
}

export default function GoodreadsCard({ data }: GoodreadsCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Book className="h-6 w-6 text-amber-600" />
          Goodreads
        </h2>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 mb-1">
            <Book className="h-4 w-4" />
            <span className="text-sm">Books Read</span>
          </div>
          <div className="text-2xl font-bold text-amber-900 dark:text-amber-300">
            {data.booksRead}
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 mb-1">
            <BookOpen className="h-4 w-4" />
            <span className="text-sm">Pages Read</span>
          </div>
          <div className="text-2xl font-bold text-blue-900 dark:text-blue-300">
            {data.pagesRead.toLocaleString()}
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-yellow-700 dark:text-yellow-400 mb-1">
            <Star className="h-4 w-4" />
            <span className="text-sm">Avg Rating</span>
          </div>
          <div className="text-2xl font-bold text-yellow-900 dark:text-yellow-300">
            {data.averageRating.toFixed(1)} ⭐
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-green-700 dark:text-green-400 mb-1">
            <BookOpen className="h-4 w-4" />
            <span className="text-sm">Currently Reading</span>
          </div>
          <div className="text-2xl font-bold text-green-900 dark:text-green-300">
            {data.currentlyReading}
          </div>
        </div>
      </div>

      {/* Top Books */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
          Top Rated Books
        </h3>
        <div className="space-y-2">
          {data.topBooks.slice(0, 5).map((book, index) => (
            <div
              key={index}
              className="bg-slate-50 dark:bg-slate-700 rounded-lg p-3"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-slate-900 dark:text-white truncate">
                    {book.title}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    {book.author}
                  </div>
                </div>
                <div className="flex items-center gap-1 ml-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-yellow-600 dark:text-yellow-400">
                    {book.rating}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* To Read */}
      <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4">
        <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">
          Want to Read
        </div>
        <div className="text-2xl font-bold text-slate-900 dark:text-white">
          {data.toRead} books
        </div>
      </div>
    </div>
  )
}

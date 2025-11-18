import axios from 'axios'
import { GoodreadsStats } from '@/types'
import { parseString } from 'xml2js'
import { promisify } from 'util'

const parseXML = promisify(parseString)
const GOODREADS_API = 'https://www.goodreads.com'

export class GoodreadsClient {
  private apiKey: string
  private userId: string

  constructor(apiKey: string, userId: string) {
    this.apiKey = apiKey
    this.userId = userId
  }

  private async fetch(endpoint: string, params: Record<string, string> = {}) {
    const response = await axios.get(`${GOODREADS_API}${endpoint}`, {
      params: {
        key: this.apiKey,
        ...params,
      },
    })
    return response.data
  }

  async getStats(): Promise<GoodreadsStats> {
    try {
      // Get user's shelves
      const shelvesXML = await this.fetch(`/shelf/list.xml`, { user_id: this.userId })
      const shelves: any = await parseXML(shelvesXML)

      // Get read books
      const readBooksXML = await this.fetch(`/review/list/${this.userId}.xml`, {
        shelf: 'read',
        per_page: '100',
        sort: 'date_read',
      })
      const readBooks: any = await parseXML(readBooksXML)

      // Get currently reading
      const currentlyReadingXML = await this.fetch(`/review/list/${this.userId}.xml`, {
        shelf: 'currently-reading',
        per_page: '20',
      })
      const currentlyReading: any = await parseXML(currentlyReadingXML)

      // Get to-read
      const toReadXML = await this.fetch(`/review/list/${this.userId}.xml`, {
        shelf: 'to-read',
        per_page: '20',
      })
      const toRead: any = await parseXML(toReadXML)

      // Parse read books
      const reviews = readBooks.GoodreadsResponse?.reviews?.[0]?.review || []
      const booksRead = parseInt(readBooks.GoodreadsResponse?.reviews?.[0]?.$?.total || '0')

      let pagesRead = 0
      let totalRating = 0
      let ratingCount = 0
      const topBooks: any[] = []

      reviews.forEach((review: any) => {
        const book = review.book?.[0]
        const rating = parseInt(review.rating?.[0] || '0')
        const pages = parseInt(book?.num_pages?.[0] || '0')

        if (pages > 0) pagesRead += pages
        if (rating > 0) {
          totalRating += rating
          ratingCount++
        }

        topBooks.push({
          title: book?.title?.[0] || 'Unknown',
          author: book?.authors?.[0]?.author?.[0]?.name?.[0] || 'Unknown',
          rating: rating,
          dateRead: review.read_at?.[0] || undefined,
        })
      })

      const averageRating = ratingCount > 0 ? totalRating / ratingCount : 0

      const currentlyReadingCount = parseInt(
        currentlyReading.GoodreadsResponse?.reviews?.[0]?.$?.total || '0'
      )
      const toReadCount = parseInt(toRead.GoodreadsResponse?.reviews?.[0]?.$?.total || '0')

      // Sort top books by rating
      const sortedTopBooks = topBooks
        .filter((book) => book.rating > 0)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 10)

      return {
        id: `goodreads-${Date.now()}`,
        booksRead,
        pagesRead,
        averageRating,
        currentlyReading: currentlyReadingCount,
        toRead: toReadCount,
        topBooks: sortedTopBooks,
        timestamp: new Date(),
      }
    } catch (error) {
      console.error('Error fetching Goodreads stats:', error)
      throw error
    }
  }
}

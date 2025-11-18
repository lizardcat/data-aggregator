import cron from 'node-cron'
import { DataFetcher } from '../lib/data-fetcher'

console.log('Starting scheduled data sync service...')

// Run every hour at the 0 minute mark
cron.schedule('0 * * * *', async () => {
  console.log(`[${new Date().toISOString()}] Running scheduled data sync...`)

  const fetcher = new DataFetcher()

  try {
    await fetcher.fetchAllData()
    console.log(`[${new Date().toISOString()}] Scheduled sync completed successfully`)
  } catch (error) {
    console.error(`[${new Date().toISOString()}] Error during scheduled sync:`, error)
  }
})

console.log('Scheduled sync service is running. Data will be fetched every hour.')
console.log('Press Ctrl+C to stop.')

// Keep the process running
process.on('SIGINT', () => {
  console.log('\nStopping scheduled sync service...')
  process.exit(0)
})

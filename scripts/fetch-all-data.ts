import { DataFetcher } from '../lib/data-fetcher'

async function main() {
  console.log('Starting data fetch...')

  const fetcher = new DataFetcher()

  try {
    const results = await fetcher.fetchAllData()

    console.log('\n=== Fetch Results ===')
    console.log('GitHub:', results.github ? '✓ Success' : '✗ Skipped or Failed')
    console.log('Spotify:', results.spotify ? '✓ Success' : '✗ Skipped or Failed')
    console.log('Twitter:', results.twitter ? '✓ Success' : '✗ Skipped or Failed')
    console.log('\nData fetch completed!')
  } catch (error) {
    console.error('Error during data fetch:', error)
    process.exit(1)
  }
}

main()

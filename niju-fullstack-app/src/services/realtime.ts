
import client from '../lib/appwrite'

export function subscribeLeaderboard(callback:(payload:any)=>void) {
  return client.subscribe(
    'databases.default.collections.leaderboard.documents',
    (response) => {
      callback(response)
    }
  )
}

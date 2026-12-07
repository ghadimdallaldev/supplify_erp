import { logger } from '../lib/logger.js'
import { query } from '../lib/db.js'
import { config } from '../config/env.js'

/**
 * Delete historical GPS pings older than GPS_LOCATION_RETENTION_DAYS.
 * Does not remove driver_latest_location rows (operational snapshot).
 */
const BATCH_SIZE = 5_000
const MAX_BATCHES_PER_RUN = 200

export async function runDriverLocationRetentionJob() {
  const days = config.GPS_LOCATION_RETENTION_DAYS ?? 90
  if (days <= 0) {
    return { deletedCount: 0, skipped: 'retention_disabled' }
  }

  // Small batches keep each statement short (no long lock, no giant WAL burst).
  let deletedCount = 0
  for (let batch = 0; batch < MAX_BATCHES_PER_RUN; batch++) {
    const { rowCount } = await query(
      `DELETE FROM driver_location_ping
       WHERE id IN (
         SELECT id FROM driver_location_ping
         WHERE recorded_at < now() - ($1::int * interval '1 day')
         LIMIT $2
       )`,
      [days, BATCH_SIZE]
    )
    deletedCount += rowCount ?? 0
    if ((rowCount ?? 0) < BATCH_SIZE) break
  }
  if (deletedCount > 0) {
    logger.info('Driver location retention purge', { deletedCount, retentionDays: days })
  }
  return { deletedCount, retentionDays: days }
}

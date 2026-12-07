-- Retention deletes old pings by recorded_at; no existing index leads with it.
CREATE INDEX IF NOT EXISTS idx_driver_location_ping_recorded_at
  ON driver_location_ping (recorded_at);

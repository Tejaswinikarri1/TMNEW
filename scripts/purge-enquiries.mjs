import pg from "pg";

const days = Number(process.env.ENQUIRY_RETENTION_DAYS);
if (!Number.isFinite(days) || days < 1) {
  console.error("Set ENQUIRY_RETENTION_DAYS to the number of days the owner approved. Nothing was deleted.");
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: true } : undefined,
});

try {
  await client.connect();
  const res = await client.query("DELETE FROM enquiries WHERE created_at < now() - ($1 || ' days')::interval", [String(days)]);
  console.log(`Deleted ${res.rowCount} enquiries older than ${days} days.`);
} catch (err) {
  console.error("Purge failed:", err.message);
  process.exitCode = 1;
} finally {
  await client.end();
}

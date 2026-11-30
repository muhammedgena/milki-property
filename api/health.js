const { getPool } = require("./_db");

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  try {
    const result = await getPool().query("select current_timestamp as database_time");
    return res.status(200).json({
      ok: true,
      service: "MILKI PROPERTY API",
      database: "connected",
      timestamp: result.rows[0].database_time
    });
  } catch (error) {
    const missing = error.code === "DATABASE_URL_MISSING";
    console.error("MILKI PROPERTY health check failed:", error.code || error.message);
    return res.status(missing ? 503 : 503).json({
      ok: false,
      service: "MILKI PROPERTY API",
      database: "unavailable",
      error: missing ? "Database connection is not configured" : "Database connection failed"
    });
  }
};

const { getPool } = require("./_db");

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const { type, purpose, city, q } = req.query || {};
  const values = [];
  const where = ["status = 'published'"];

  if (type && ["house", "apartment", "land", "commercial"].includes(String(type).toLowerCase())) {
    values.push(String(type).toLowerCase());
    where.push("property_type = $" + values.length);
  }
  if (purpose && ["sale", "rent"].includes(String(purpose).toLowerCase())) {
    values.push(String(purpose).toLowerCase());
    where.push("purpose = $" + values.length);
  }
  if (city && String(city).trim()) {
    values.push("%" + String(city).trim().slice(0, 80) + "%");
    where.push("(city ILIKE $" + values.length + " OR COALESCE(area, '') ILIKE $" + values.length + ")");
  }
  if (q && String(q).trim()) {
    values.push("%" + String(q).trim().slice(0, 100) + "%");
    where.push("(title ILIKE $" + values.length + " OR description ILIKE $" + values.length + " OR city ILIKE $" + values.length + " OR COALESCE(area, '') ILIKE $" + values.length + ")");
  }

  try {
    const sql = `
      SELECT id, title, description, property_type, purpose, price, currency,
             city, area, bedrooms, bathrooms, area_sqm, created_at
      FROM public.mp_property_listings
      WHERE ${where.join(" AND ")}
      ORDER BY created_at DESC
      LIMIT 60
    `;
    const result = await getPool().query(sql, values);
    res.setHeader("Cache-Control", "s-maxage=30, stale-while-revalidate=120");
    return res.status(200).json({ ok: true, count: result.rowCount, properties: result.rows });
  } catch (error) {
    console.error("MILKI PROPERTY listings query failed:", error.code || error.message);
    return res.status(503).json({
      ok: false,
      error: "Property listings are temporarily unavailable"
    });
  }
};

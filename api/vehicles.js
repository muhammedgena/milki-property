import { neon } from "@neondatabase/serverless";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!process.env.DATABASE_URL) return res.status(503).json({ error: "Listings database is not configured." });
  try {
    const sql = neon(process.env.DATABASE_URL);
    const action = ["sale", "rent"].includes(String(req.query.action || "").toLowerCase())
      ? String(req.query.action).toLowerCase() : null;
    const q = String(req.query.q || "").trim().slice(0, 100);
    const search = q ? `%${q.replace(/[\\%_]/g, "\\$&")}%` : null;
    const vehicles = await sql`
      SELECT id, title, description, purpose, price, currency, city, area,
             image_url, contact_phone, vehicle_make, vehicle_model, vehicle_year,
             vehicle_transmission, vehicle_fuel, vehicle_mileage_km, created_at
      FROM public.mp_properties
      WHERE status = 'published' AND property_type = 'vehicle'
        AND (${action}::text IS NULL OR purpose = ${action})
        AND (${search}::text IS NULL OR title ILIKE ${search}
          OR city ILIKE ${search} OR COALESCE(vehicle_make,'') ILIKE ${search}
          OR COALESCE(vehicle_model,'') ILIKE ${search})
      ORDER BY created_at DESC LIMIT 60
    `;
    res.setHeader("Cache-Control", "s-maxage=30, stale-while-revalidate=120");
    return res.status(200).json({ vehicles });
  } catch (error) {
    console.error("MILKI PROPERTY vehicle API:", error?.message || "unknown");
    return res.status(503).json({ error: "Could not load vehicle listings." });
  }
}

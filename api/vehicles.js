import { neon } from "@neondatabase/serverless";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!process.env.DATABASE_URL) return res.status(503).json({ error: "Listings database is not configured." });
  try {
    const sql = neon(process.env.DATABASE_URL);
    const requestedPurpose = String(req.query.purpose || req.query.action || "").toLowerCase();
    const action = ["sale", "rent"].includes(requestedPurpose) ? requestedPurpose : null;
    const q = String(req.query.q || "").trim().slice(0, 100);
    const search = q ? `%${q.replace(/[\\%_]/g, "\\$&")}%` : null;
    const vehicles = await sql`
      SELECT id, title, description, purpose, price, currency, city, area,
             image_url, contact_phone, vehicle_make, vehicle_model, vehicle_year,
             vehicle_transmission, vehicle_fuel, vehicle_mileage_km, created_at,
             (SELECT COALESCE(json_agg(json_build_object('id',m.id,'media_type',m.media_type,'object_key',m.object_key)), '[]'::json)
              FROM public.mp_property_media m WHERE m.property_id = public.mp_properties.id) AS media
      FROM public.mp_properties
      WHERE status = 'published' AND property_type = 'vehicle'
        AND (${action}::text IS NULL OR purpose = ${action})
        AND (${search}::text IS NULL OR title ILIKE ${search}
          OR city ILIKE ${search} OR COALESCE(vehicle_make,'') ILIKE ${search}
          OR COALESCE(vehicle_model,'') ILIKE ${search})
      ORDER BY created_at DESC LIMIT 60
    `;
    res.setHeader("Cache-Control", "s-maxage=30, stale-while-revalidate=120");
    const mediaBase = (process.env.AWS_ENDPOINT_URL_S3 || "").replace(/\/$/,"") + "/" + (process.env.PROPERTY_MEDIA_BUCKET || "property-media") + "/";
    for (const item of vehicles) item.media = (item.media || []).map(m => ({ ...m, url: mediaBase + m.object_key }));
    return res.status(200).json({ vehicles });
  } catch (error) {
    console.error("MILKI PROPERTY vehicle API:", error?.message || "unknown");
    return res.status(503).json({ error: "Could not load vehicle listings." });
  }
}

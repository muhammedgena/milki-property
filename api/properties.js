import { neon } from "@neondatabase/serverless";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!process.env.DATABASE_URL) {
    return res.status(503).json({ error: "Database is not configured" });
  }

  try {
    const sql = neon(process.env.DATABASE_URL);
    const keyword = String(req.query.q || "").trim().slice(0, 100);
    const type = String(req.query.type || "").toLowerCase();
    const purpose = String(req.query.purpose || "").toLowerCase();

    const allowedTypes = ["house", "apartment", "land", "commercial", "vehicle"];
    const allowedPurposes = ["sale", "rent"];
    const selectedType = allowedTypes.includes(type) ? type : null;
    const selectedPurpose = allowedPurposes.includes(purpose) ? purpose : null;
    const search = keyword ? `%${keyword.replace(/[\\%_]/g, "\\$&")}%` : null;

    const properties = await sql`
      SELECT id, title, description, property_type, purpose, price, currency,
             city, area, bedrooms, bathrooms, area_sqm, image_url, created_at,
             (SELECT COALESCE(json_agg(json_build_object('id',m.id,'media_type',m.media_type,'object_key',m.object_key)), '[]'::json)
              FROM public.mp_property_media m WHERE m.property_id = public.mp_properties.id) AS media
      FROM public.mp_properties
      WHERE status = 'published'
        AND (${selectedType}::text IS NULL OR property_type = ${selectedType})
        AND (${selectedPurpose}::text IS NULL OR purpose = ${selectedPurpose})
        AND (
          ${search}::text IS NULL OR
          title ILIKE ${search} OR city ILIKE ${search} OR
          COALESCE(area, '') ILIKE ${search} OR
          COALESCE(description, '') ILIKE ${search}
        )
      ORDER BY created_at DESC
      LIMIT 30
    `;

    res.setHeader("Cache-Control", "s-maxage=30, stale-while-revalidate=120");
    const mediaBase = (process.env.AWS_ENDPOINT_URL_S3 || "").replace(/\/$/,"") + "/" + (process.env.PROPERTY_MEDIA_BUCKET || "property-media") + "/";
    for (const item of properties) item.media = (item.media || []).map(m => ({ ...m, url: mediaBase + m.object_key }));
    return res.status(200).json({ properties });
  } catch (error) {
    console.error("MILKI PROPERTY listings API error:", error?.message || "unknown");
    return res.status(503).json({ error: "Listings database is not ready. Apply database/schema.sql in Neon SQL Editor." });
  }
}

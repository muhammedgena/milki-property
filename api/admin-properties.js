import { neon } from "@neondatabase/serverless";
import { createRemoteJWKSet, jwtVerify } from "jose";

const jwks = process.env.NEON_AUTH_JWKS_URL
  ? createRemoteJWKSet(new URL(process.env.NEON_AUTH_JWKS_URL))
  : null;
const issuer = process.env.NEON_AUTH_BASE_URL
  ? new URL(process.env.NEON_AUTH_BASE_URL).origin
  : null;

async function requireAdmin(req) {
  const header = req.headers.authorization || "";
  if (!header.toLowerCase().startsWith("bearer ") || !jwks || !issuer) return null;
  try {
    const { payload } = await jwtVerify(header.slice(7), jwks, { issuer });
    if (typeof payload.sub !== "string" || !payload.sub) return null;
    const sql = neon(process.env.DATABASE_URL);
    const rows = await sql`
      SELECT user_id::text AS id
      FROM public.mp_admins
      WHERE user_id = ${payload.sub}::uuid
      LIMIT 1
    `;
    return rows[0]?.id || null;
  } catch {
    return null;
  }
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Vary", "Authorization");
  if (!["GET", "PATCH"].includes(req.method)) {
    res.setHeader("Allow", "GET, PATCH");
    return res.status(405).json({ error: "Method not allowed." });
  }
  if (!process.env.DATABASE_URL || !jwks || !issuer) {
    return res.status(503).json({ error: "Admin service is not configured for this environment." });
  }

  try {
    const adminId = await requireAdmin(req);
    if (!adminId) return res.status(403).json({ error: "This account is not authorized to access the admin dashboard." });
    const sql = neon(process.env.DATABASE_URL);

    if (req.method === "GET") {
      const requested = String(req.query.status || "all").toLowerCase();
      const allowed = ["all", "pending", "published", "rejected", "archived"];
      if (!allowed.includes(requested)) return res.status(400).json({ error: "Choose a valid status filter." });
      const status = requested === "all" ? null : requested;
      const [properties, counts] = await Promise.all([
        sql`
          SELECT p.id, p.title, p.description, p.property_type, p.purpose,
                 p.price, p.currency, p.city, p.area, p.bedrooms, p.bathrooms,
                 p.area_sqm, p.image_url, p.contact_phone, p.vehicle_make,
                 p.vehicle_model, p.vehicle_year, p.vehicle_transmission,
                 p.vehicle_fuel, p.vehicle_mileage_km, p.status,
                 p.moderation_note, p.created_at, p.updated_at, p.reviewed_at,
                 p.owner_id, u.name AS owner_name, u.email AS owner_email,
                 COALESCE((
                   SELECT json_agg(json_build_object(
                     'id', m.id, 'media_type', m.media_type,
                     'object_key', m.object_key, 'content_type', m.content_type
                   ) ORDER BY m.created_at)
                   FROM public.mp_property_media m WHERE m.property_id = p.id
                 ), '[]'::json) AS media
          FROM public.mp_properties p
          LEFT JOIN neon_auth."user" u ON u.id::text = p.owner_id
          WHERE (${status}::text IS NULL OR p.status = ${status})
          ORDER BY CASE p.status WHEN 'pending' THEN 0 WHEN 'rejected' THEN 1 WHEN 'published' THEN 2 ELSE 3 END,
                   p.created_at DESC
          LIMIT 200
        `,
        sql`
          SELECT
            count(*)::int AS total,
            count(*) FILTER (WHERE status='pending')::int AS pending,
            count(*) FILTER (WHERE status='published')::int AS published,
            count(*) FILTER (WHERE status='rejected')::int AS rejected,
            count(*) FILTER (WHERE status='archived')::int AS archived
          FROM public.mp_properties
        `
      ]);
      return res.status(200).json({ properties, counts: counts[0] || {} });
    }

    const id = String(req.body?.id || "").trim();
    const action = String(req.body?.action || "").toLowerCase();
    const note = String(req.body?.note || "").trim();
    if (!/^[0-9]{1,18}$/.test(id)) return res.status(400).json({ error: "A valid listing ID is required." });
    if (!["approve", "reject"].includes(action)) return res.status(400).json({ error: "Choose approve or reject." });
    if (action === "reject" && (note.length < 5 || note.length > 500)) {
      return res.status(400).json({ error: "Add a rejection reason between 5 and 500 characters." });
    }
    const status = action === "approve" ? "published" : "rejected";
    const moderationNote = action === "approve" ? null : note;
    const rows = await sql`
      UPDATE public.mp_properties
      SET status = ${status},
          moderation_note = ${moderationNote},
          reviewed_at = NOW(),
          reviewed_by = ${adminId}::uuid,
          updated_at = NOW()
      WHERE id = ${id}::bigint AND status <> 'archived'
      RETURNING id, title, status, moderation_note, reviewed_at
    `;
    if (!rows.length) return res.status(404).json({ error: "Listing not found or archived." });
    return res.status(200).json({ property: rows[0], message: action === "approve" ? "Listing approved and published." : "Listing rejected." });
  } catch (error) {
    console.error("MILKI PROPERTY admin API error:", error?.message || "unknown");
    return res.status(503).json({ error: "Could not complete the admin request. Please try again." });
  }
}

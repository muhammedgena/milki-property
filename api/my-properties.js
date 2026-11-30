import { neon } from "@neondatabase/serverless";
import { createRemoteJWKSet, jwtVerify } from "jose";

const jwks = process.env.NEON_AUTH_JWKS_URL
  ? createRemoteJWKSet(new URL(process.env.NEON_AUTH_JWKS_URL))
  : null;
const issuer = process.env.NEON_AUTH_BASE_URL
  ? new URL(process.env.NEON_AUTH_BASE_URL).origin
  : null;

async function requireUser(req) {
  const header = req.headers.authorization || "";
  if (!header.toLowerCase().startsWith("bearer ") || !jwks || !issuer) return null;
  try {
    const { payload } = await jwtVerify(header.slice(7), jwks, { issuer });
    return typeof payload.sub === "string" && payload.sub.length ? payload.sub : null;
  } catch {
    return null;
  }
}

const allowedTypes = ["house", "apartment", "land", "commercial"];
const allowedPurposes = ["sale", "rent"];

function clean(body = {}) {
  const title = String(body.title || "").trim();
  const description = String(body.description || "").trim();
  const property_type = String(body.property_type || "").toLowerCase();
  const purpose = String(body.purpose || "").toLowerCase();
  const city = String(body.city || "").trim();
  const area = String(body.area || "").trim();
  const price = Number(body.price);
  const bedrooms = body.bedrooms === "" || body.bedrooms == null ? null : Number(body.bedrooms);
  const bathrooms = body.bathrooms === "" || body.bathrooms == null ? null : Number(body.bathrooms);
  const area_sqm = body.area_sqm === "" || body.area_sqm == null ? null : Number(body.area_sqm);
  const image_url = String(body.image_url || "").trim();
  const contact_phone = String(body.contact_phone || "").trim();
  if (title.length < 8 || title.length > 120) throw new Error("Title must be 8–120 characters.");
  if (description.length > 5000) throw new Error("Description is too long.");
  if (!allowedTypes.includes(property_type)) throw new Error("Choose a valid property type.");
  if (!allowedPurposes.includes(purpose)) throw new Error("Choose sale or rent.");
  if (!city || city.length > 100) throw new Error("Enter a valid city.");
  if (!Number.isFinite(price) || price <= 0 || price > 999999999999) throw new Error("Enter a valid price in ETB.");
  if (bedrooms !== null && (!Number.isSafeInteger(bedrooms) || bedrooms < 0)) throw new Error("Bedrooms must be a whole number of zero or more.");
  if (bathrooms !== null && (!Number.isSafeInteger(bathrooms) || bathrooms < 0)) throw new Error("Bathrooms must be a whole number of zero or more.");
  if (area_sqm !== null && (!Number.isFinite(area_sqm) || area_sqm <= 0)) throw new Error("Area size must be greater than zero.");
  if (image_url && (!/^https:\/\//i.test(image_url) || image_url.length > 1000)) throw new Error("Photo URL must start with https://.");
  if (contact_phone.length > 40) throw new Error("Phone number is too long.");
  return { title, description, property_type, purpose, city, area: area || null, price, bedrooms, bathrooms, area_sqm, image_url: image_url || null, contact_phone: contact_phone || null };
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Vary", "Authorization");
  if (!["GET", "POST", "PUT", "DELETE"].includes(req.method)) {
    res.setHeader("Allow", "GET, POST, PUT, DELETE");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const ownerId = await requireUser(req);
  if (!ownerId) return res.status(401).json({ error: "Please sign in again to manage your properties." });
  if (!process.env.DATABASE_URL) return res.status(503).json({ error: "Database is not configured." });

  try {
    const sql = neon(process.env.DATABASE_URL);
    if (req.method === "GET") {
      const properties = await sql`
        SELECT id, title, description, property_type, purpose, price, currency, city, area,
               bedrooms, bathrooms, area_sqm, image_url, contact_phone, status, created_at, updated_at
        FROM public.mp_properties
        WHERE owner_id = ${ownerId}
        ORDER BY created_at DESC LIMIT 100
      `;
      return res.status(200).json({ properties });
    }

    if (req.method === "POST") {
      const p = clean(req.body);
      const rows = await sql`
        INSERT INTO public.mp_properties
          (owner_id, title, description, property_type, purpose, price, currency, city, area,
           bedrooms, bathrooms, area_sqm, image_url, contact_phone, status)
        VALUES
          (${ownerId}, ${p.title}, ${p.description}, ${p.property_type}, ${p.purpose}, ${p.price}, 'ETB',
           ${p.city}, ${p.area}, ${p.bedrooms}, ${p.bathrooms}, ${p.area_sqm}, ${p.image_url}, ${p.contact_phone}, 'pending')
        RETURNING id, title, status, created_at
      `;
      return res.status(201).json({ property: rows[0], message: "Property submitted for review." });
    }

    const id = Number(req.query.id);
    if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({ error: "A valid property ID is required." });
    if (req.method === "PUT") {
      const p = clean(req.body);
      const rows = await sql`
        UPDATE public.mp_properties SET
          title=${p.title}, description=${p.description}, property_type=${p.property_type},
          purpose=${p.purpose}, price=${p.price}, city=${p.city}, area=${p.area},
          bedrooms=${p.bedrooms}, bathrooms=${p.bathrooms}, area_sqm=${p.area_sqm},
          image_url=${p.image_url}, contact_phone=${p.contact_phone},
          status='pending', updated_at=NOW()
        WHERE id=${id} AND owner_id=${ownerId} AND status <> 'archived'
        RETURNING id, title, status, updated_at
      `;
      if (!rows.length) return res.status(404).json({ error: "Property not found." });
      return res.status(200).json({ property: rows[0], message: "Changes saved and sent for review." });
    }

    const rows = await sql`
      UPDATE public.mp_properties SET status='archived', updated_at=NOW()
      WHERE id=${id} AND owner_id=${ownerId} AND status <> 'archived'
      RETURNING id
    `;
    if (!rows.length) return res.status(404).json({ error: "Property not found." });
    return res.status(200).json({ message: "Property archived." });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Request failed.";
    if (/Title must|Description is|Choose|Enter a valid|Bedrooms must|Bathrooms must|Area size must|Photo URL|Phone number/.test(message)) {
      return res.status(400).json({ error: message });
    }
    console.error("MILKI PROPERTY owner API error:", message);
    return res.status(503).json({ error: "Could not complete this request. Please try again." });
  }
}

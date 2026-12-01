export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const authUrl = process.env.NEON_AUTH_BASE_URL;
  if (!authUrl) return res.status(503).json({ error: "Authentication is not configured." });
  try {
    const parsed = new URL(authUrl);
    if (parsed.protocol !== "https:" || !parsed.pathname.endsWith("/neondb/auth")) {
      return res.status(503).json({ error: "Authentication configuration is invalid." });
    }
    return res.status(200).json({ auth_url: authUrl });
  } catch {
    return res.status(503).json({ error: "Authentication configuration is invalid." });
  }
}

import { createAuthClient } from "https://esm.sh/@neon/auth@latest";

const $ = (id) => document.getElementById(id);
const message = (text, error = false) => {
  $("message").textContent = text;
  $("message").className = "message show" + (error ? " error" : "");
};
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money = (value) => new Intl.NumberFormat("en-ET", { maximumFractionDigits: 0 }).format(Number(value || 0));
let auth;
let properties = [];

async function token() {
  const result = await auth.token();
  if (result.error || !result.data?.token) throw new Error(result.error?.message || "Your session expired. Please sign in again.");
  return result.data.token;
}
async function api(method = "GET", data = null) {
  const bearer = await token();
  const url = "/api/admin-properties" + (method === "GET" ? "?status=" + encodeURIComponent($("status-filter").value) : "");
  const response = await fetch(url, {
    method,
    headers: { Authorization: "Bearer " + bearer, "Content-Type": "application/json", Accept: "application/json" },
    body: data ? JSON.stringify(data) : undefined,
    cache: "no-store"
  });
  const out = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(out.error || "Admin request failed.");
  return out;
}
function showLogin() {
  $("login-area").classList.remove("hidden");
  $("dashboard").classList.add("hidden");
  $("signout").classList.add("hidden");
}
function showDashboard() {
  $("login-area").classList.add("hidden");
  $("dashboard").classList.remove("hidden");
  $("signout").classList.remove("hidden");
}
function render() {
  const counts = window.__mpCounts || {};
  for (const key of ["total", "pending", "published", "rejected", "archived"]) $("count-" + key).textContent = counts[key] ?? 0;
  const list = $("listing-list");
  if (!properties.length) {
    list.innerHTML = '<div class="empty">No listings in this status yet. New submissions will appear here.</div>';
    return;
  }
  list.innerHTML = properties.map(p => {
    const status = String(p.status || "pending").toLowerCase();
    const media = Array.isArray(p.media) ? p.media.length : 0;
    const owner = [p.owner_name, p.owner_email, p.contact_phone].filter(Boolean).join(" · ");
    const vehicle = p.property_type === "vehicle" ? [p.vehicle_make, p.vehicle_model, p.vehicle_year].filter(Boolean).join(" ") : "";
    const details = [p.property_type, p.purpose, p.city, p.area, vehicle].filter(Boolean).join(" · ");
    const canReview = status !== "archived";
    return '<article class="listing"><div><h3>' + escapeHtml(p.title) + '</h3><div class="meta">ETB ' + money(p.price) + ' · ' + escapeHtml(details) + '<br>' + escapeHtml(p.description || "") + '<br>Submitted: ' + escapeHtml(new Date(p.created_at).toLocaleString()) + ' · Media files: ' + media + '</div><div class="owner">Owner: ' + escapeHtml(owner || p.owner_id || "Unknown") + '</div><span class="status ' + escapeHtml(status) + '">' + escapeHtml(status) + '</span>' + (p.moderation_note ? '<div class="reason">Review note: ' + escapeHtml(p.moderation_note) + '</div>' : '') + '</div><div class="actions">' + (canReview ? '<button class="btn primary" data-action="approve" data-id="' + escapeHtml(p.id) + '">Approve & publish</button><button class="btn danger" data-action="reject" data-id="' + escapeHtml(p.id) + '">Reject</button>' : '') + '</div></article>';
  }).join("");
  list.querySelectorAll("[data-action]").forEach(button => button.addEventListener("click", async () => {
    const action = button.dataset.action;
    let note = "";
    if (action === "reject") {
      note = window.prompt("Enter the reason for rejecting this listing (at least 5 characters):") || "";
      if (note.trim().length < 5) { message("A rejection reason of at least 5 characters is required.", true); return; }
    } else if (!window.confirm("Approve this listing and publish it on the public website?")) return;
    button.disabled = true;
    try {
      const out = await api("PATCH", { id: button.dataset.id, action, note });
      message(out.message || "Listing review saved.");
      await load();
    } catch (error) {
      message(error.message || "Could not update this listing.", true);
      button.disabled = false;
    }
  }));
}
async function load() {
  $("listing-list").innerHTML = '<div class="empty">Loading listings…</div>';
  const out = await api();
  properties = Array.isArray(out.properties) ? out.properties : [];
  window.__mpCounts = out.counts || {};
  render();
}
async function init() {
  try {
    const configResponse = await fetch("/api/auth-config", { cache: "no-store", headers: { Accept: "application/json" } });
    if (!configResponse.ok) throw new Error("Secure sign-in is not configured for this environment.");
    const config = await configResponse.json();
    if (!config.auth_url) throw new Error("Secure sign-in is not configured for this environment.");
    auth = createAuthClient(config.auth_url);
    const session = await auth.getSession();
    if (session.data?.user) {
      try { showDashboard(); await load(); }
      catch (error) { showLogin(); message(error.message || "Admin access is unavailable.", true); }
    } else showLogin();
  } catch (error) {
    showLogin();
    message(error.message || "Could not initialize admin sign-in.", true);
  }
}
$("login-form").addEventListener("submit", async event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const button = event.currentTarget.querySelector("button[type=submit]");
  button.disabled = true;
  try {
    const result = await auth.signIn.email({ email: form.get("email"), password: form.get("password") });
    if (result.error) throw new Error(result.error.message || "Sign in failed.");
    showDashboard();
    await load();
    message("Signed in. Admin access verified.");
  } catch (error) {
    showLogin();
    message(error.message || "Sign in failed or this account is not an administrator.", true);
  } finally { button.disabled = false; }
});
$("show-forgot").addEventListener("click", () => {
  $("forgot-email").value = $("login-form").elements.email.value.trim();
  $("forgot-form").classList.remove("hidden");
  $("login-form").classList.add("hidden");
  $("show-forgot").classList.add("hidden");
  message("Enter the email address for your account. We will send a reset link if an account matches.");
});
$("hide-forgot").addEventListener("click", () => {
  $("forgot-form").classList.add("hidden");
  $("login-form").classList.remove("hidden");
  $("show-forgot").classList.remove("hidden");
  $("message").className = "message";
});
$("forgot-form").addEventListener("submit", async event => {
  event.preventDefault();
  const email = $("forgot-email").value.trim();
  const button = $("forgot-submit");
  button.disabled = true;
  try {
    const result = await auth.requestPasswordReset({
      email,
      redirectTo: new URL("/forgot-password.html", window.location.origin).toString()
    });
    if (result.error) throw new Error(result.error.message || "Could not request a password reset.");
    message("If an account exists for this email, a password reset link has been sent. Please check your inbox and spam folder.");
  } catch (error) {
    message(error.message || "Could not request a password reset. Please try again later.", true);
  } finally { button.disabled = false; }
});
$("signout").addEventListener("click", async () => {
  try { await auth.signOut(); showLogin(); message("You have signed out."); }
  catch (error) { message(error.message || "Could not sign out.", true); }
});
$("status-filter").addEventListener("change", async () => {
  try { await load(); } catch (error) { message(error.message || "Could not load listings.", true); }
});
init();
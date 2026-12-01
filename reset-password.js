import { createAuthClient } from "https://esm.sh/@neon/auth@latest";

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(window.location.search);
const token = params.get("token");
const message = (text, error = false) => {
  $("message").textContent = text;
  $("message").className = "message show" + (error ? " error" : "");
};
let auth;

async function init() {
  if (params.get("error") || !token) {
    $("reset-form").classList.add("hidden");
    message("This password reset link is invalid or has expired. Return to admin sign in and request a new link.", true);
    return;
  }
  try {
    const response = await fetch("/api/auth-config", { cache: "no-store", headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Secure sign-in is not configured.");
    const config = await response.json();
    if (!config.auth_url) throw new Error("Secure sign-in is not configured.");
    auth = createAuthClient(config.auth_url);
  } catch (error) {
    $("reset-form").classList.add("hidden");
    message(error.message || "Could not initialize secure password reset.", true);
  }
}

$("reset-form").addEventListener("submit", async event => {
  event.preventDefault();
  const password = $("password").value;
  const confirm = $("confirm-password").value;
  if (password.length < 8) { message("Use at least 8 characters for your new password.", true); return; }
  if (password !== confirm) { message("The passwords do not match. Please try again.", true); return; }
  const button = $("submit");
  button.disabled = true;
  try {
    const result = await auth.resetPassword({ newPassword: password, token });
    if (result.error) throw new Error(result.error.message || "The password could not be updated.");
    $("reset-form").classList.add("hidden");
    message("Your password has been updated. You can now sign in with your new password.");
  } catch (error) {
    message(error.message || "The reset link may have expired. Request a new one and try again.", true);
  } finally { button.disabled = false; }
});

init();
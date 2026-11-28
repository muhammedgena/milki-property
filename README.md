# MILKI PROPERTY

**Find a place to belong.**

A responsive property-discovery website for homes, land and commercial spaces in Ethiopia.

## Current build

- Responsive landing page for mobile, tablet and desktop
- Property discovery and listing-purpose search interface
- Property type and sale/rent filter controls
- Owner listing enquiry call-to-action
- About, process and contact sections

## Project status

This repository currently contains the first front-end landing page. Property listings, user accounts, owner dashboards, moderation, payments, messaging, multilingual content and database integration are **not implemented yet**. The enquiry email is a placeholder and must be replaced with a verified business contact before launch.

## Local preview

Open `index.html` in a browser.

## Production checklist

Before accepting real listings or payments, connect a secured backend, implement authentication and role-based access, validate and moderate property submissions, protect contact information, and test the complete workflow. Do not collect payments until pricing, receipts, refunds and support processes are defined.

© MILKI PROPERTY

## Backend foundation (prepared, not deployed)

- `supabase/schema.sql` defines the initial profiles, property listings, listing media and inquiries tables.
- Row Level Security is enabled with owner-scoped access and public access limited to published listings.
- Listing status changes are reserved for a trusted moderation service; browser users cannot self-publish.
- Profile permissions prevent users from assigning themselves the admin role.
- This SQL file is a reviewed starting point only. It has **not** been applied to a database.

### Supabase setup blocker

A separate Supabase project named **MILKI PROPERTY** could not be created because the current organization has reached its Free-plan active-project limit. No existing project was repurposed, paused, deleted or modified. Do not apply this schema to MILKISHOP or another unrelated project.

Before enabling accounts, listings or uploads:
1. Create a dedicated MILKI PROPERTY Supabase project (or explicitly authorize a suitable separate project).
2. Apply and test the schema there.
3. Create a private media Storage bucket with owner-scoped policies.
4. Configure only the publishable key in the browser; keep service-role credentials server-side.
5. Replace the placeholder contact email and implement the real account, moderation and listing workflows.

No online payment is implemented.

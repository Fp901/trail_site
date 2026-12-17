/// <reference types="astro/client" />

// Self-hosted font packages (Fontsource) are imported for their CSS side effects
// only and ship no type declarations for the bare/CSS entry points. Declare them so
// `astro check` (strict) accepts the imports in Layout/pages.
declare module '@fontsource/*';
declare module '@fontsource-variable/*';

// Typed environment variables (Part 11.6). All optional so the build never depends on them;
// they are read lazily at runtime. PUBLIC_* are exposed to the client; the rest are server-only.
interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL?: string;
  // Build-time flag (astro.config.mjs vite.define): true only in the GitHub Pages demo build.
  readonly STATIC_DEMO: boolean;
  readonly PUBLIC_SUPABASE_URL?: string;
  readonly PUBLIC_SUPABASE_ANON_KEY?: string;
  readonly PUBLIC_PAYSTACK_PUBLIC_KEY?: string;
  // server-only
  readonly SUPABASE_SERVICE_ROLE_KEY?: string;
  readonly PAYSTACK_SECRET_KEY?: string;
  readonly EMAIL_API_KEY?: string;
  readonly EMAIL_FROM?: string;
  readonly BOOKINGS_NOTIFY_TO?: string;
  readonly BOOKING_DEPOSIT_PERCENT?: string;
  readonly HOLD_MINUTES?: string;
  readonly CRON_SECRET?: string;
  // Operator dashboard (Part 3): comma-separated allowlist (preferred) — only these emails may sign in.
  readonly ADMIN_EMAILS?: string;
  readonly MARKETING_NOTIFY_TO?: string;
  // Legacy single-value form of the above; still read as a fallback.
  readonly ADMIN_EMAIL?: string;
  // Marketing team (Part 18): the secret each employee's tool server token is derived from
  // (/api/marketing/mcp/<employee>, lib/marketing-auth.ts).
  readonly MARKETING_TOOLS_TOKEN?: string;
  // The owner's Post button (Part 18, 0024): the Meta system-user token and the Facebook Page id.
  readonly META_ACCESS_TOKEN?: string;
  readonly META_PAGE_ID?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}

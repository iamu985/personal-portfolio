# Deployment — Cloudflare Pages

This site is built with Astro's Cloudflare adapter and deploys to **Cloudflare Pages**.

## 1. Build settings

When creating the Cloudflare Pages project (connected to your Git repo), use:

| Setting | Value |
| --- | --- |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | `18` or later (set `NODE_VERSION` env var if needed) |

## 2. Environment variables

Add these in **Pages → Settings → Environment variables** (for both Production and Preview):

| Variable | Scope | Notes |
| --- | --- | --- |
| `PUBLIC_SUPABASE_URL` | Plaintext | Supabase project URL |
| `PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Plaintext | Supabase publishable (anon) key |
| `SUPABASE_SECRET_KEY` | **Secret / Encrypted** | Server-only — never expose to the browser |
| `PUBLIC_CF_ANALYTICS_TOKEN` | Plaintext (optional) | Enables Cloudflare Web Analytics beacon |

> `PUBLIC_*` variables are inlined into the client bundle. Keep secrets out of any `PUBLIC_` name.

## 3. SESSION KV binding

The Astro Cloudflare adapter uses a KV namespace named `SESSION` for session storage. If you see the build/runtime warning:

```
Invalid binding `SESSION`
```

create and bind a KV namespace:

1. **Workers & Pages → KV** → create a namespace (e.g. `portfolio-session`).
2. In **Pages → Settings → Functions → KV namespace bindings**, add a binding:
   - **Variable name:** `SESSION`
   - **KV namespace:** the namespace created above.
3. Bind it for both Production and Preview environments.

If you manage configuration via `wrangler.toml`/`wrangler.jsonc`, add the equivalent `kv_namespaces` entry with `binding = "SESSION"`.

## 4. Supabase configuration

### GitHub OAuth (admin login)

1. In Supabase → **Authentication → Providers → GitHub**, enable GitHub and add your GitHub OAuth app's Client ID/Secret.
2. In Supabase → **Authentication → URL Configuration**, set:
   - **Site URL:** your production domain (e.g. `https://your-domain.com`).
   - **Redirect URLs:** include both production and preview origins, e.g.
     - `https://your-domain.com/**`
     - `https://*.pages.dev/**`
     - `http://localhost:4321/**` (local dev)
3. Add admin GitHub users to the `admin_users` table so `private.is_site_owner()` returns true for them.

### Storage

Buckets (`profile-images`, `media`, `resume-files`, `certificates`) are public-read; writes are gated by `private.is_site_owner()`. No extra Pages configuration is required.

## 5. Custom domain

In **Pages → Custom domains**, add your domain and follow the DNS instructions. After the domain is live:

- Update `site` in `astro.config.mjs` to the production URL so canonical URLs, the sitemap, and Open Graph image URLs are absolute and correct.
- Update `SITE_URL` in `src/config/site.ts` to match.
- Update the `Sitemap:` line in `public/robots.txt`.

## 6. Post-deploy checklist

- [ ] Production env vars set (and `SUPABASE_SECRET_KEY` marked as secret).
- [ ] `SESSION` KV binding configured.
- [ ] Supabase redirect URLs include the deployed origin(s).
- [ ] `/admin` GitHub login works for an `admin_users` member.
- [ ] `astro.config.mjs` `site` and `SITE_URL` point at the real domain.
- [ ] Cloudflare Web Analytics token added (optional).

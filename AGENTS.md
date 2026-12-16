<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Project-Specific Context (Critical — Read First)

This project was migrated from Supabase (Postgres + Storage + Auth) to a **fully self-hosted stack**:

- **Database:** MySQL (`<db-name>`), accessed via `lib/db.ts` (`query`/`queryOne` helpers using `mysql2/promise`). NEVER reintroduce Supabase client code.
- **Auth:** Custom JWT-based auth (`lib/auth.ts`), not Supabase Auth. Admin credentials live in `.env.local` (`ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, `JWT_SECRET`). Route protection is handled by `proxy.ts` (Next.js 16 renamed `middleware.ts`) for `/admin/*`, and by a `requireAuth()` check inside each admin API route for `/api/*` (except `/api/public/*`, which is intentionally open).
- **File uploads:** `/api/upload` writes directly to `public/media/` on disk (no cloud storage). Uploaded image URLs are stored as relative paths like `/media/filename.ext`.
- **API structure:** Admin CRUD lives under `/api/<table>` (requires auth for POST/PUT/DELETE, but GET is currently unauthenticated — be careful not to expose unpublished content there). Public-facing reads for the live site live under `/api/public/<table>` (published rows only).
- **Known incomplete/buggy areas as of this note:**
  - Image upload flow (cover image in `BlogManager.tsx` → `/api/upload`) is not correctly persisting/reading back files — needs debugging.
  - `components/admin/TiptapEditor.tsx` exists but is unused; the blog/pages editors still use `@uiw/react-md-editor`, which has poor RTL/Persian support. Evaluate whether to finish wiring up `TiptapEditor` as the replacement.
- Before making further changes, read `lib/db.ts`, `lib/auth.ts`, and one existing API route (e.g. `app/api/blog-posts/route.ts`) to match existing conventions exactly (error message language is Persian, response shapes, etc).
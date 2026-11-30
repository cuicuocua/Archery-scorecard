# load.cjs

## load.cjs
- esbuild — already a devDependency for the site build, so this adds no new dependency

## load.cjs createClient
- `createClient()` from @supabase/supabase-js, which the module calls at the top level to build its `supabase` client. Real credentials are fine here — the client is never actually used by anything this test suite calls, so no network request happens.

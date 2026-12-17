// Public settings of the site's Supabase project.
//
// Both values are public by design and safe in source code: the publishable key
// only allows what the database rules (row-level security, supabase/setup.sql)
// allow. Never put a secret key (sb_secret_…) or the service_role key here.
//
// VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY (or SUPABASE_URL / SUPABASE_ANON_KEY
// for the build script) override these, e.g. to try another project.
export const SUPABASE_URL = 'https://gxvminlrkkvaqpsdbyfz.supabase.co'
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_Ez1MyJtfs4cEUNoOMncd1A_OgECnebr'

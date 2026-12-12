import { createClient } from '@supabase/supabase-js';

// Project URL and publishable key only. Never put the secret key or DB password here.
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;

// null when .env is missing, so screens can show a configuration error instead of crashing.
export const supabase = url && key ? createClient(url, key) : null;

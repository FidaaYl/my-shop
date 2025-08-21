// lib/config/database.js

import { createClient } from '@supabase/supabase-js'

// Retrieve environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Check if environment variables are set
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase URL and/or Anon Key are missing from .env.local');
}

// Create and export the Supabase client. This is our single source of truth for connecting to the database.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);


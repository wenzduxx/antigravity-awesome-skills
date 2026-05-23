import { createClient, SupabaseClient } from '@supabase/supabase-js'

// Public Supabase credentials for the read-only community save counts feed.
// The browser UI does not perform shared writes.
const supabaseUrl =
  (import.meta as ImportMeta & { env: Record<string, string> }).env.VITE_SUPABASE_URL

const supabaseAnonKey =
  (import.meta as ImportMeta & { env: Record<string, string> }).env.VITE_SUPABASE_ANON_KEY

// Create a single supabase client for interacting with the database.
// If the env vars are missing, the client initializes but requests will fail securely
// without leaking fallbacks.
export const supabase: SupabaseClient = createClient(supabaseUrl || 'https://placeholder.supabase.co', supabaseAnonKey || 'placeholder-key')

// Type for star data in the database
export interface SkillStarData {
  skill_id: string
  star_count: number
}

import { createClient } from '@supabase/supabase-js'

// 请替换为你的 Supabase 项目 URL 和 Anon Key
const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  'https://jimwaegyornwbcfidglw.supabase.co'
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImppbXdhZWd5b3Jud2JjZmlkZ2x3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMxMDMwNDYsImV4cCI6MjA3ODY3OTA0Nn0.3Z_7N9hJJxhQBrNGNE3Nu8kL1ohhclMbfm_lIg-suY4'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)


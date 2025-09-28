import { createClient } from '@supabase/supabase-js';
import { Task } from '../types';

// Read credentials from environment variables for production (e.g., Netlify)
// Fallback to hardcoded values for local development
// FIX: Use optional chaining (`?.`) to safely access `import.meta.env`, which might
// be undefined in environments that don't support it, preventing a crash.
const env = (import.meta as any).env;
const supabaseUrl: string = env?.VITE_SUPABASE_URL || 'https://dyfljmemofheucdytinl.supabase.co';
const supabaseAnonKey: string = env?.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR5ZmxqbWVtb2ZoZXVjZHl0aW5sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkwNTI3MDQsImV4cCI6MjA3NDYyODcwNH0.TLWgrA-sQfo2Vva3KG_QcDDp0vthSn7HMZVYLGG04Z8';

interface Database {
  public: {
    Tables: {
      tasks: {
        Row: Task;
        Insert: Omit<Task, 'id' | 'created_at'>;
        Update: Partial<Task>;
      };
    };
  };
}

let supabase;

if (!supabaseUrl || !supabaseAnonKey || supabaseUrl.includes('YOUR_SUPABASE_URL')) {
    console.warn("Supabase credentials are not properly configured. The app might not work as expected. Please check your environment variables.");
} else {
    supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);
}

export { supabase };
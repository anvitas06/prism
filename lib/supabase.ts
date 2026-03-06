import { createClient } from '@supabase/supabase-js';

// This pulls the keys you just saved in .env.local
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// This creates the "client" that we will use to talk to your database
export const supabase = createClient(supabaseUrl, supabaseKey);
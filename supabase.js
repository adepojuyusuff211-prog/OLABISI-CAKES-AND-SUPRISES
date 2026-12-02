
const SUPABASE_URL = "https://cyworobmvxyguwjforyu.supabase.co";

// Paste your actual Supabase Publishable Key between the quotation marks.
const SUPABASE_PUBLISHABLE_KEY = "PASTE_YOUR_PUBLISHABLE_KEY_HERE";

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

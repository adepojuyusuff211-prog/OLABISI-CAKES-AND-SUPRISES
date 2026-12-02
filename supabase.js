
const SUPABASE_URL = "https://cyworobmvxyguwjforyu.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_aGo5y58R41ZY1d5JOJmdOQ_N4OPnLiN";

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

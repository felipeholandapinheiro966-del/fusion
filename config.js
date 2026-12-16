const SUPABASE_URL = "https://xbjhfqtrtyuljbdfzohn.supabase.co";

const SUPABASE_KEY = "sb_publishable_hlUELVoMPyyhVe7m0Y9uZg_VWN7iVzq";

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
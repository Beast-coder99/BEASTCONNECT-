// supabase.js — BEAST CONNECT Configuration
const SUPABASE_URL = "https://wdrwztawcjzavamrbtpw.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_xzWKZ1xOh0knrKXPBTsNjQ_Evc-M1cv";
const SUPABASE_PROJECT_ID = "wdrwztawcjzavamrbtpw";

let supabaseClient = null;

if (window.supabase && SUPABASE_URL.startsWith("https://")) {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} else {
  console.warn("BEAST CONNECT: Weka SUPABASE_URL na SUPABASE_ANON_KEY halisi ndani ya supabase.js");
}

window.supabaseClient = supabaseClient;
window.SUPABASE_PROJECT_ID = SUPABASE_PROJECT_ID;
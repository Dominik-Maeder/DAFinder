import { createClient } from "https://esm.sh/@supabase/supabase-js";
import { SUPABASE_KEY, SUPABASE_URL } from "./config.js";

const supabaseUrl = SUPABASE_URL;
const supabaseKey = SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function createUser(email, password) {
  const { data, error } = await supabase.auth.signUp({
    email: email,
    password: password,
  });
  console.log(error);
}

export async function loginUser(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password,
  });
  if (error) {
    return {
      success: false,
      error: error,
    };
  }

  return {
    success: true,
    redirectTo: "/",
    user: data,
  };
}

const getUrl = () => {
  let url = process
    ? env?.NEXT_PUBLIC_BASE_URL ??
      process?.env?.NEXT_PUBLIC_VERCEL_UR ??
      "http://localhost:5500"
    : (url = url.startsWith("https") ? url : `https://${url}`);
  url = url.endsWith("/") ? url : `${url}/`;
  return url;
};

// redirect needs to get fixed when public
export async function loginWithDiscord() {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "discord",
    options: {
      redirectTo: 'http://localhost:5500/frontend/dashboard.html',
    },
  });
  console.log(data, error);
}

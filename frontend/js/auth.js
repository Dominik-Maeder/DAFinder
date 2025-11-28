import { createUser, loginUser, loginWithDiscord } from "./supabase.js";

/**
 * Login a User via Supabase
 */
async function loginWithSupabase() {
  let email = document.getElementById("logginEmail").value;
  let password = document.getElementById("loggingPassword").value;

  if (email && password) {
    let login = await loginUser(email, password);
    if (!login.success) {
      displayError();
      console.log(login.error.message);
    } else {
      window.location.href = "./dashboard.html";
    }
  }
}

/**
 * Registers a new user in Supabase
 */
async function registerInSupabase() {
  let email = document.getElementById("logginEmail").value;
  let password = document.getElementById("loggingPassword").value;

  if (isValid(email, password)) {
    await createUser(email, password);
  } else {
    displayError();
  }
}

// This i have to work on later
function displayError() {
  alert("Please enter a valid email and password.");
}

/**
 * Validates email and password
 * @param {string} email
 * @param {string} password
 * @returns
 */
function isValid(email, password) {
  let validatedEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };
  return validatedEmail(email) && password.length >= 6;
}

/**
 * works but has to be tested more and redirect missing
 */
async function discordLogin() {
    let discord = await loginWithDiscord();
    console.log(discord);
}

// helpers becouse its a Module
window.loginWithSupabase = loginWithSupabase;
window.registerInSupabase = registerInSupabase;
window.discordLogin = discordLogin;

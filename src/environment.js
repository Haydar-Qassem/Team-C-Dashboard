const environment = {
  // Local Storage & Cookies Keys
  lang: "_lang",
  localLang: "lang",
  TOKEN_KEY: "token",
  REFRESH_TOKEN_KEY: "refreshToken",
  USER_KEY: "challenges_user", // change chanllenges into the project name
  PENDING_PROFILE_KEY: "challenges_pending_profile", // change chanllenges into the project name

  // App Info
  appName: "AlDandashi Dashboard",
  siteUrl: import.meta.env.VITE_SITE_URL || "http://localhost:5173/",

  // API ENDPOINTS

  // auth
  profile: "profile",

  staff: "manage/staff",

  // Base API URL;
  API_URL: import.meta.env.VITE_API_URL || "http://localhost:8000/api/v1",
};

export default environment;

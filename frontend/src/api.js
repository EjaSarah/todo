// axios ..library for making http requests

import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000",
  headers: { "Content-Type": "application/json" },
  withCredentials: true, // ✅ important for HTTP-only cookie auth
});

export default api;

// axios ..library for making http requests

// import axios from "axios";

// const api = axios.create({
//   baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000",
//   headers: { "Content-Type": "application/json" },
// });
// export default api;

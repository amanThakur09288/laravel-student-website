// import axios from "axios";

// const apiBaseURL = import.meta.env.VITE_API_BASE_URL;

// const api = axios.create({
//   baseURL: apiBaseURL,
//   timeout: 15000,
//   withCredentials: true,
//   withXSRFToken: true,
//   headers: {
//     Accept: "application/json",
//     "Content-Type": "application/json",
//     "X-Requested-With": "XMLHttpRequest",
//   },
// });

// export const getCsrfCookie = async () => {
//   const apiOrigin = new URL(apiBaseURL).origin;

//   return axios.get(`${apiOrigin}/sanctum/csrf-cookie`, {
//     withCredentials: true,
//     withXSRFToken: true,
//     headers: {
//       Accept: "application/json",
//       "X-Requested-With": "XMLHttpRequest",
//     },
//   });
// };

// // The live server turns PUT/PATCH/DELETE into GET (405 error).
// // So send them as POST with ?_method=PUT (Laravel treats it as PUT).
// api.interceptors.request.use((config) => {
//   const method = (config.method || "get").toLowerCase();

//   if (["put", "patch", "delete"].includes(method)) {
//     config.params = {
//       ...(config.params || {}),
//       _method: method.toUpperCase(),
//     };
//     config.method = "post";
//   }

//   return config;
// });

// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response) {
//       console.error("API Error:", {
//         status: error.response.status,
//         url: error.config?.url,
//         data: error.response.data,
//       });
//     } else {
//       console.error("Network/API Error:", error.message);
//     }

//     return Promise.reject(error);
//   },
// );

// export default api;

import axios from "axios";
import store from "../redux/store";
import { clearStudent } from "../redux/slices/studentAuthSlice";
const apiBaseURL = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
  baseURL: apiBaseURL,
  timeout: 15000,
  withCredentials: true,
  withXSRFToken: true,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
});

export const getCsrfCookie = async () => {
  const apiOrigin = new URL(apiBaseURL).origin;

  return axios.get(`${apiOrigin}/sanctum/csrf-cookie`, {
    withCredentials: true,
    withXSRFToken: true,
    headers: {
      Accept: "application/json",
      "X-Requested-With": "XMLHttpRequest",
    },
  });
};

// The live server turns PUT/PATCH/DELETE into GET (405 error).
// So send them as POST with ?_method=PUT (Laravel treats it as PUT).
api.interceptors.request.use((config) => {
  const method = (config.method || "get").toLowerCase();

  if (["put", "patch", "delete"].includes(method)) {
    config.params = {
      ...(config.params || {}),
      _method: method.toUpperCase(),
    };
    config.method = "post";
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const message = String(error.response?.data?.message || "").toLowerCase();
    const isLoginRequest = error.config?.url?.includes("login");

    // The server says the session ended, so log the student out in the UI too.
    const sessionEnded =
      status === 401 || (status === 403 && message.includes("log in"));

    if (sessionEnded && !isLoginRequest) {
      store.dispatch(clearStudent());

      if (window.location.pathname !== "/student/login") {
        window.location.href = "/student/login";
      }
    }

    if (error.response) {
      console.error("API Error:", {
        status: error.response.status,
        url: error.config?.url,
        data: error.response.data,
      });
    } else {
      console.error("Network/API Error:", error.message);
    }

    return Promise.reject(error);
  },
);

export default api;
export const config = {
  demoMode: false,  // <-- false = use REAL database!
  apiUrl: "http://localhost:8080/api"
}


// export const config = {
//   demoMode: import.meta.env.VITE_DEMO_MODE !== "false",
//   apiUrl:
//     (import.meta.env.VITE_API_URL as string | undefined) ??
//     "http://localhost:8080/api",
// };


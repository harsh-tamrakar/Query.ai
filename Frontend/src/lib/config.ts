const isLocal = typeof window !== "undefined" && (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");
export const BACKEND_URL = isLocal ? "http://localhost:3000" : "https://query-ai-gwj8.onrender.com";

// version 1 completed

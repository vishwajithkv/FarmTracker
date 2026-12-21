const API_URL = import.meta.env.VITE_API_URL || "/api";

export async function requestApi(path, options = {}) {
  let response;
  try {
    response = await fetch(API_URL + path, {
      ...options,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    throw new Error("Cannot reach the server. Check that the backend is running and try again.");
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("The server did not return a valid response. Check that the backend is running.");
  }
  if (!response.ok) {
    const error = new Error(data.message || "Request failed. Please try again.");
    error.status = response.status;
    throw error;
  }
  return data;
}

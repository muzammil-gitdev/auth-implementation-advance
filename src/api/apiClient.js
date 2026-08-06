const baseUrl = import.meta.env.VITE_BASE_URL;

let accessToken = null;

export function setAccessToken(token) {
    accessToken = token;
}

export async function apiFetch(endpoint, options = {}) {
    const headers = {
        "Content-Type": "application/json",
        ...options.headers
    }
    if (accessToken) {
        headers["authorization"] = `Bearer ${accessToken}`
    }

    return fetch(`${baseUrl}${endpoint}`, {
        ...options,
        headers,
        credentials: "include"
    })
}
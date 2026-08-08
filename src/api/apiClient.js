const baseUrl = import.meta.env.VITE_BASE_URL;

let accessToken = null;

export function setAccessToken(token) {
    accessToken = token;
}

async function refreshAccessToken() {
    try {
        const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/auth/refresh-token`, { method: "GET", credentials: "include" });
        if (!res.ok) return false;
        const data = await res.json();
        setAccessToken(data.accessToken)
        return true;
    } catch (error) {
        return false
    }
}

export async function apiFetch(endpoint, options = {}) {

    const headers = {
        "Content-Type": "application/json",
        ...options.headers
    }
    if (accessToken) {
        headers["authorization"] = `Bearer ${accessToken}`
    }

    let response = await fetch(`${baseUrl}${endpoint}`, { ...options, headers });

    // ======= Normal till here, Below this the if accessToken we access the refresh token via API and get another accessTOken

    if (response.status === 401 && !options._retry) {
        const refreshed = await refreshAccessToken();
        if (refreshed) {
            const retryHeaders = { ...headers, authorization: `Bearer ${accessToken}` };
            response = await fetch(`${baseUrl}${endpoint}`, {
                ...options,
                headers: retryHeaders,
                credentials: "include",
                _retry: true, // not read by fetch itself, just a marker your logic checks above
            });
        }
    }

    return response;
}
// src/services/api.js
const DEFAULT_HEADERS = {
  "Content-Type": "application/json",
};

const parseBody = async (response) => {
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
};

const request = async (method, url, payload) => {
  try {
    const response = await fetch(url, {
      method,
      headers: DEFAULT_HEADERS,
      body: payload ? JSON.stringify(payload) : undefined,
    });

    const data = await parseBody(response);

    if (!response.ok) {
      return {
        success: false,
        data,
        status: response.status,
        error: `Request failed with status ${response.status}`,
      };
    }

    return { success: true, data, status: response.status };
  } catch (error) {
    return {
      success: false,
      data: null,
      status: 0,
      error: error.message || "Network request failed",
    };
  }
};

export const api = {
  get: (url) => request("GET", url),
  post: (url, payload) => request("POST", url, payload),
  put: (url, payload) => request("PUT", url, payload),
  delete: (url) => request("DELETE", url),
};

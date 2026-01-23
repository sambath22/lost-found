import api from "./api"; // relative path to api.js

const API_URL = import.meta.env.VITE_API_URL;

export function registerUser(data) {
  return api.post("/auth/register", data); // sends data to your backend register route
}

export function loginUser(data) {
  return api.post("/login", data);
}

export function logoutUser() {
  return api.post("/logout");
}

export const authApi = {
  async login(credentials) {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    if (!response.ok)
      throw new Error((await response.json()).message || "Login failed");
    return response.json();
  },

  async checkAccountStatus(email) {
    const response = await fetch(`${API_URL}/auth/check-status`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (!response.ok)
      throw new Error((await response.json()).message || "Status check failed");
    return response.json();
  },

  // Add more as needed, e.g., register, verifyOTP, etc.
  async register(data) {
    // Placeholder for register
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok)
      throw new Error((await response.json()).message || "Registration failed");
    return response.json();
  },

  async verifyOTP(otpData) {
    // Placeholder
    const response = await fetch(`${API_URL}/auth/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(otpData),
    });
    if (!response.ok)
      throw new Error((await response.json()).message || "Verification failed");
    return response.json();
  },

  // Forgot password, reset, etc.
};

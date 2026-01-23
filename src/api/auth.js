// src/api/auth.js
import api from "./api"; // relative path to api.js

export function registerUser(data) {
  return api.post("/auth/register", data); // sends data to your backend register route
}

export function loginUser(data) {
  return api.post("/login", data);
}

export function logoutUser() {
  return api.post("/logout");
}

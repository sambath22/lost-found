// src/api/api.js
import axios from "axios";

// Create a reusable Axios instance
const api = axios.create({
  baseURL: "http://ant-g2-landf.tt.linkpc.net/api/v1", // your backend URL
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export default api;

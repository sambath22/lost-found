// src/router/index.js
import { createRouter, createWebHistory } from "vue-router";

// =========================
// Auth Pages
// =========================
import Login from "@/modules/auth/Login.vue";
import Register from "@/modules/auth/Register.vue";
import ForgotPassword from "@/modules/auth/ForgotPassword.vue";
import ResetPassword from "@/modules/auth/ResetPassword.vue";
import OTP from "@/modules/auth/OTP.vue";
import VerifyOTP from "@/modules/auth/verifyOTP.vue";

// =========================
// Admin Pages and Layouts
// =========================
import AdminLayout from "@/app/layouts/AdminLayout.vue";
import CategoryList from "@/modules/categories/CategoryList.vue";
import HomePage from "@/modules/home/HomePage.vue";
import Dashboard from "../modules/admin/Dashboard.vue";
import User from "../modules/user/User.vue";
import ReportList from "../modules/reports/ReportList.vue";

// =========================
// Route Definitions
// =========================
const routes = [
  // -------------------------
  // Auth Routes
  // -------------------------
  { path: "/", name: "Register", component: Register },
  { path: "/login", name: "Login", component: Login },
  {
    path: "/forgot-password",
    name: "ForgotPassword",
    component: ForgotPassword,
  },
  { path: "/reset-password", name: "ResetPassword", component: ResetPassword },
  { path: "/otp", name: "OTP", component: OTP },
  { path: "/verify-otp", name: "VerifyOTP", component: VerifyOTP },

  // -------------------------
  // Home Route
  // -------------------------
  { path: "/home", name: "Home", component: HomePage },

  // -------------------------
  // Admin Routes (Protected)
  // -------------------------
  {
    path: "/admin",
    component: AdminLayout,
    meta: { requiresAuth: true },
    redirect: { name: "Dashboard" }, // ✅ redirect here
    children: [
      {
        path: "dashboard",
        name: "Dashboard",
        component: Dashboard,
        meta: { title: "Categories" },
      },
      {
        path: "users",
        name: "Users",
        component: User,
        meta: { title: "Categories" },
      },
      {
        path: "categories",
        name: "Categories",
        component: CategoryList,
        meta: { title: "Categories" },
      },
      {
        path: "reports",
        name: "Reports",
        component: ReportList,
        meta: { title: "Categories" },
      },
      // Add more admin children here as needed
    ],
  },
  // -------------------------
  // Catch-all / 404 route (optional)
  // -------------------------
  {
    path: "/:pathMatch(.*)*",
    redirect: "/login", // redirect unknown routes to login or a 404 page
  },
];

// =========================
// Create Router Instance
// =========================
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

// =========================
// Navigation Guards (Optional)
// =========================
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth) {
    // Example: check if user is logged in
    const isAuthenticated = Boolean(localStorage.getItem("token"));
    if (!isAuthenticated) return next("/login");
  }
  next();
});

export default router;

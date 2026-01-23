import { createRouter, createWebHistory } from "vue-router";
import Login from "@/modules/auth/Login.vue";
import Register from "@/modules/auth/Register.vue";
import OTP from "@/modules/auth/OTP.vue";
import verifyOTP from "@/modules/auth/verifyOTP.vue";
// import Dashboard from "@/modules/dashboard/DashboardView.vue";

const routes = [
  { path: "/", name: "Register", component: Register },
  { path: "/login", name: "Login", component: Login },
  { path: "/otp", name: "OTP", component: OTP },
  { path: "/verify-otp", name: "VerifyOTP", component: verifyOTP },

  // { path: "/dashboard", name: "Dashboard", component: Dashboard },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

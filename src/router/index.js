import { createRouter, createWebHistory } from "vue-router";

// Auth pages
import Login from "@/modules/auth/Login.vue";
import ForgotPassword from "@/modules/auth/ForgotPassword.vue";
import ResetPassword from "@/modules/auth/ResetPassword.vue";

// Admin layout and pages
import AdminLayout from "@/app/layouts/AdminLayout.vue";
import CategoryList from "@/modules/categories/CategoryList.vue";
import HomePage from "@/modules/home/HomePage.vue";

const routes = [
  // Auth routes
  {
    path: "/",
    redirect: "/login",
  },
  {
    path: "/login",
    name: "login",
    component: Login,
  },
  {
    path: "/forgot-password",
    name: "forgot-password",
    component: ForgotPassword,
  },
  {
    path: "/reset-password",
    name: "reset-password",
    component: ResetPassword,
  },

  // Home route
  {
    path: "/home",
    name: "home",
    component: HomePage,
  },

  // Admin routes
  {
    path: "/admin",
    component: AdminLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: "categories",
        name: "categories",
        component: CategoryList,
        meta: { title: "Categories" },
      },
      // Add more admin children here if needed
    ],
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;

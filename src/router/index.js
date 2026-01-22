// import { createRouter, createWebHistory } from 'vue-router'
// import AdminLayout from '@/app/layouts/AdminLayout.vue'
// import CategoryList from '@/modules/categories/CategoryList.vue'

// const router = createRouter({
//   history: createWebHistory(import.meta.env.BASE_URL),
//   routes: [
//     {
//       path: '/', component: AdminLayout, meta: { requiresAuth: true }, children: [
        
//       ]
//     },
//     { path: '/categories', name: 'categories', component: CategoryList, meta: {title: 'Categories'} },

//   ],
// })

// export default router

import { createRouter, createWebHistory } from "vue-router";
import AdminLayout from "@/app/layouts/AdminLayout.vue";
import CategoryList from "@/modules/categories/CategoryList.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      component: AdminLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: "categories",
          name: "categories",
          component: CategoryList,
          meta: { title: "Categories" },
        },
      ],
    },
  ],
});

export default router;

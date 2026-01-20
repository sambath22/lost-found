router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isLoggedIn) {
    next({ name: 'login' })
  } else if (authStore.isLoggedIn) {
    // Prevent logged-in users from seeing login/register
    if (['login', 'register', 'forgot-password'].includes(to.name)) {
      if (authStore.isAdmin) {
        next({ name: 'admin-dashboard' })
      } else {
        next({ name: 'home' })
      }
      return
    }
  }
  next()
})
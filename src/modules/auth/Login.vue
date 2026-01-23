<template>
  <div
    class="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900"
  >
    <h1 class="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Login</h1>
    <form class="flex flex-col gap-4 w-full max-w-sm">
      <input
        v-model="email"
        type="email"
        placeholder="Email"
        class="px-4 py-2 border rounded"
      />
      <input
        v-model="password"
        type="password"
        placeholder="Password"
        class="px-4 py-2 border rounded"
      />
      <button
        type="button"
        @click="onLogin"
        class="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Login
      </button>
    </form>
    <p class="mt-4 text-gray-700 dark:text-gray-300">
      Don't have an account?
      <router-link to="/register" class="text-blue-500 font-bold ml-1">
        Register
      </router-link>
    </p>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const email = ref("");
const password = ref("");
const router = useRouter();

function onLogin() {
  // Temporary demo login
  console.log("Login with:", email.value, password.value);
  // Redirect to dashboard after login
  router.push("/dashboard");
}
</script>

<template>
  <div class="sidebar">
    <!-- Logo Section -->
    <div class="logo-section">
      <div class="d-flex align-items-center gap-3">
        <div class="logo-icon">
          <!-- Logo SVG -->
        </div>
        <div class="logo-text">
          <h1>ANT Lost&Found</h1>
          <p>Admin Panel</p>
        </div>
      </div>
    </div>

    <!-- Navigation Menu -->
    <nav class="nav-menu">
      <a
        href="#"
        class="nav-item"
        :class="{ active: activePage === 'dashboard' }"
        @click.prevent="setActive('dashboard')"
      >
        <!-- Dashboard SVG -->
        <span>Dashboard</span>
      </a>

      <a
        href="#"
        class="nav-item"
        :class="{ active: activePage === 'users' }"
        @click.prevent="setActive('users')"
      >
        <!-- Users SVG -->
        <span>Users</span>
      </a>

      <a
        href="#"
        class="nav-item"
        :class="{ active: activePage === 'categories' }"
        @click.prevent="setActive('categories')"
      >
        <!-- Categories SVG -->
        <span>Categories</span>
      </a>

      <a
        href="#"
        class="nav-item"
        :class="{ active: activePage === 'reports' }"
        @click.prevent="setActive('reports')"
      >
        <!-- Reports SVG -->
        <span>Reports</span>
      </a>

      <a
        href="#"
        class="nav-item"
        :class="{ active: activePage === 'profile' }"
        @click.prevent="setActive('profile')"
      >
        <!-- Profile SVG -->
        <span>Profile</span>
      </a>
    </nav>

    <!-- User Section -->
    <div class="user-section">
      <div class="d-flex align-items-center gap-3 mb-3">
        <div class="user-avatar">👤</div>
        <div class="user-details">
          <h3>Admin User</h3>
          <p>admin@ant.com</p>
        </div>
      </div>
      <button class="logout-btn">
        <!-- Logout SVG -->
        <span>Logout</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const activePage = ref("dashboard"); // default active

const setActive = (page) => {
  activePage.value = page;
};
</script>

<style scoped>
.nav-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  color: #adb5bd;
  text-decoration: none;
  transition: background-color 0.3s ease;
}

.nav-item.active {
  background-color: #343a40;
  color: #fff;
}
</style>

    <style scoped>
body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    "Helvetica Neue", Arial, sans-serif;
  background-color: #f5f5f5;
}

.sidebar {
  width: 300px;
  height: 100vh;
  background-color: #ffffff;
  border-right: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
}

.logo-section {
  padding: 15.5px 20px;
  border-bottom: 1px solid #e5e7eb;
}

.logo-icon {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
}

.logo-text h1 {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 2px;
}

.logo-text p {
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 0;
}

.nav-menu {
  flex: 1;
  padding: 16px 12px;
  overflow-y: auto;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  margin-bottom: 4px;
  border-radius: 8px;
  color: #4b5563;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
  cursor: pointer;
  border: none;
  background: none;
  width: 100%;
}

.nav-item:hover {
  background-color: #f3f4f6;
  color: #111827;
}

.nav-item.active {
  background-color: #dbeafe;
  color: #2563eb;
}

.nav-item svg {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.user-section {
  padding: 20px;
  border-top: 1px solid #e5e7eb;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #fde68a;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.user-details h3 {
  font-size: 14px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 2px;
}

.user-details p {
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 0;
}

.logout-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px;
  background-color: transparent;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  color: #4b5563;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.logout-btn:hover {
  background-color: #f9fafb;
  border-color: #d1d5db;
}

.logout-btn svg {
  width: 18px;
  height: 18px;
}
</style>
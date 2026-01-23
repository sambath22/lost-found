<template>
  <div class="admin-layout">
    <Navbar @toggleSidebar="handleToggleSidebar" />
    <Sidebar :isOpen="showSidebar" />

    <!-- Main Content -->
    <main class="content mt-5" :class="{ expanded: !showSidebar }">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { ref } from "vue";
import Navbar from "@/components/layout/NavbarAdmin.vue";
import Sidebar from "@/components/layout/SidebarAdmin.vue";

const showSidebar = ref(true);

const handleToggleSidebar = () => {
  showSidebar.value = !showSidebar.value;
};
</script>

<style scoped>
.admin-layout {
  min-height: 100vh;
}

.content {
  margin-left: 250px;
  padding: 1.5rem;
  transition: margin-left 0.3s ease;
}

.content.expanded {
  margin-left: 0;
}
</style>

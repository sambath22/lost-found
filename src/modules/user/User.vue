<template>
  <h1>Users</h1>

  <BaseSelect
    v-model="selectedRole"
    :items="roles"
    textField="Select Role"
    labelField="name"
    valueField="id"
  />

  <div v-if="role">
    <h3>Role Detail</h3>
    <p>ID: {{ role.id }}</p>
    <p>Name: {{ role.name }}</p>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import { useUserStore } from "@/stores/userStore";

const userStore = useUserStore();

const roles = ref([]);
const selectedRole = ref(null);
const role = ref(null);

/* Load roles (LIST) */
onMounted(async () => {
  roles.value = await userStore.fetchUserRoles();
});

/* Load ONE role when selected */
watch(selectedRole, async (val) => {
  if (val?.id) {
    role.value = await userStore.fetchRoleById(val.id);
  } else {
    role.value = null;
  }
});
</script>

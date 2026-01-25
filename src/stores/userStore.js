import { defineStore } from "pinia";
import { ref } from "vue";
import api from "@/api/user";

export const useUserStore = defineStore("user", () => {
  const token = ref(localStorage.getItem("token"));

  const fetchUserRoles = async () => {
    try {
      const res = await api.get("/roles");
      return res.data.data;
    } catch (err) {
      console.error("Error fetching roles:", err);
      return [];
    }
  };

  const fetchRoleById = async (id) => {
    try {
      const res = await api.get(`/roles/${id}`);
      return res.data.data; // ✅ single object
    } catch (err) {
      console.error("Error fetching role:", err);
      return null;
    }
  };

  return {
    token, // ✅ MUST return token
    fetchUserRoles,
    fetchRoleById,
  };
});

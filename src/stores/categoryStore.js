// import { ref, computed } from 'vue'
// import { defineStore } from 'pinia'
// import category from '../api/category'

// export const useCategoryStore = defineStore('category', () => {

//     const categories = ref([]);
//     const isLoading = ref(false);

//     const fetchCategories = async (params) => {
//         try {
//             isLoading.value = true;
//             const res = await category.get("/categories", { params });
//             categories.value = res.data.data.items;

//         } catch (err) {
//             throw err;
//         } finally {
//             isLoading.value = false;
//         }
//     };

//     const deleteCategory = async (id) => {
//         try {
//             const res = await category.delete(`/categories/${id}`);
//             return res.data;
//         } catch (err) {
//             throw err;
//         }
//     };

//     const updateCategory = async (id, payloads) => {
//         try {
//             const res = await category.put(`/categories/${id}`, payloads);
//             return res.data;
//         } catch (err) {
//             throw err;
//         }
//     };

//     const createCategory = async (payloads) => {
//         try {
//             const res = await category.post(`/categories`, payloads);
//             return res.data;
//         } catch (err) {
//             throw err;
//         }
//     };

//     return { categories, isLoading, fetchCategories, deleteCategory, updateCategory, createCategory };

// })


import { ref } from "vue";
import { defineStore } from "pinia";
import api from "@/api/category";

export const useCategoryStore = defineStore("category", () => {
    const categories = ref([]);
    const isLoading = ref(false);

    const fetchCategories = async (params = {}) => {
        try {
            isLoading.value = true;
            const res = await api.get("/categories", { params });
            categories.value = res.data.data.items;
        } catch (err) {
            console.error("Fetch categories error:", err);
        } finally {
            isLoading.value = false;
        }
    };

    const createCategory = async (payload) => {
        // send payload to backend
        const res = await api.post("/categories", {
            name: payload.name,
            description: payload.description,
        });

        return res.data; // contains { result, message, data }
    };

    const updateCategory = async (id, payload) => {
        const res = await api.put(`/categories/${id}`, payload);
        return res.data;
    };

    const deleteCategory = async (id) => {
        const res = await api.delete(`/categories/${id}`);
        return res.data;
    };

    return {
        categories, isLoading, fetchCategories, createCategory, updateCategory, deleteCategory
    };
});

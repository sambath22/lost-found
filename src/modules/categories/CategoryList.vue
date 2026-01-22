<!-- <script setup>
import { ref, onMounted, watch } from 'vue';
import { useCategoryStore } from '@/stores/categoryStore';

const categoryStore = useCategoryStore();
const isLoading = ref(false);

const search = ref('');
const categories = ref([]);

const columns = [
    { key: 'name', label: 'Category Name' },
];

const fetchCategories = async () => {
    try {
        isLoading.value = true;
        await categoryStore.fetchCategories({ search: search.value });
        categories.value = categoryStore.categories;
    } catch (err) {
        throw err;
    } finally {
        isLoading.value = false;
    }
}

onMounted(async () => await fetchCategories());

let timeOut = null;
watch(search, () => {
    clearTimeout(timeOut);
    timeOut = setTimeout(async () => {
        await fetchCategories();
    }, 500);
});

const showDeleteModal = ref(false)
const selectedCategoryId = ref(null)

const openDeleteModal = (id) => {
    selectedCategoryId.value = id
    showDeleteModal.value = true
}

const confirmDelete = async () => {
    if (!selectedCategoryId.value) return

    try {
        isLoading.value = true
        await categoryStore.deleteCategory(selectedCategoryId.value)
        categories.value = categories.value.filter(
            category => category.id !== selectedCategoryId.value
        )
        showDeleteModal.value = false
        selectedCategoryId.value = null
    } catch (err) {
        throw err
    } finally {
        isLoading.value = false
    }
}

const showEditModal = ref(false)
const selectedCategory = ref(null)
const editName = ref('')

const openEditModal = (id) => {
    const category = categories.value.find(c => c.id === id)
    if (category) {
        selectedCategory.value = category
        editName.value = category.name
        showEditModal.value = true
    }
}

const confirmEdit = async () => {
    if (!selectedCategory.value || !editName.value.trim()) return

    try {
        isLoading.value = true
        await categoryStore.updateCategory(selectedCategory.value.id, { name: editName.value })

        const index = categories.value.findIndex(c => c.id === selectedCategory.value.id)
        if (index !== -1) {
            categories.value[index].name = editName.value
        }

        showEditModal.value = false
        selectedCategory.value = null
        editName.value = ''
    } catch (err) {
        throw err
    } finally {
        isLoading.value = false
    }
}

const showCreateModal = ref(false)
const newCategoryName = ref('')

const openCreateModal = () => {
    newCategoryName.value = ''
    showCreateModal.value = true
}

const confirmCreate = async () => {
    if (!newCategoryName.value.trim()) return

    try {
        isLoading.value = true
        const res = await categoryStore.createCategory({ name: newCategoryName.value })

        if (res.result) {
            categories.value.push(res.data)
            showCreateModal.value = false
            newCategoryName.value = ''
        }
    } catch (err) {
        throw err
    } finally {
        isLoading.value = false
    }
}

</script>

<template>
    <div class="container my-5 bg-black">
        <div class="d-flex justify-content-between">
            <h1 class="fw-bold">Categories</h1>
            <div>
                <BaseButton variant="dark" :isLoading="isLoading" @clicked="openCreateModal">Create category
                </BaseButton>
            </div>
        </div>
        <BaseInput v-model="search" placeholder="Search category..."></BaseInput>
        <div class="my-5">
            <BaseTable :columns="columns" :items="categories" :isLoading="isLoading" @edit="openEditModal"
                @delete="openDeleteModal">
            </BaseTable>
        </div>

        <BaseModal :isOpen="showDeleteModal" title="Confirm Delete" @close="showDeleteModal = false">
            <p>Are you sure you want to delete this category?</p>

            <div class="d-flex justify-content-end gap-2 mt-3">
                <BaseButton variant="secondary" @clicked="showDeleteModal = false">
                    Cancel
                </BaseButton>
                <BaseButton variant="danger" :isLoading="isLoading" @clicked="confirmDelete">
                    Delete
                </BaseButton>
            </div>
        </BaseModal>

        <BaseModal :isOpen="showEditModal" title="Edit Category" @close="showEditModal = false">
            <div class="mb-3">
                <label for="categoryName" class="form-label">Category Name</label>
                <input id="categoryName" v-model="editName" type="text" class="form-control"
                    placeholder="Enter category name" />
            </div>

            <div class="d-flex justify-content-end gap-2 mt-3">
                <BaseButton variant="secondary" @clicked="showEditModal = false">
                    Cancel
                </BaseButton>
                <BaseButton variant="primary" :isLoading="isLoading" @clicked="confirmEdit">
                    Save
                </BaseButton>
            </div>
        </BaseModal>

        <BaseModal :isOpen="showCreateModal" title="Create Category" @close="showCreateModal = false">
            <div class="mb-3">
                <label for="newCategoryName" class="form-label">Category Name</label>
                <input id="newCategoryName" v-model="newCategoryName" type="text" class="form-control"
                    placeholder="Enter category name" />
            </div>

            <div class="d-flex justify-content-end gap-2 mt-3">
                <BaseButton variant="secondary" @clicked="showCreateModal = false">
                    Cancel
                </BaseButton>
                <BaseButton variant="primary" :isLoading="isLoading" @clicked="confirmCreate">
                    Create
                </BaseButton>
            </div>
        </BaseModal>

    </div>
</template> -->

<script setup>
import { ref, onMounted, watch } from "vue";
import { storeToRefs } from "pinia";
import { useCategoryStore } from "@/stores/categoryStore";

const categoryStore = useCategoryStore();

const search = ref("");
let timeout = null;
const isLoading = ref(false);
const categories = ref([])

const columns = [
    { key: "name", label: "Category Name" },
    { key: 'description', label: 'Description' }
];

const fetchCategories = async () => {
    try {
        isLoading.value = true;
        await categoryStore.fetchCategories({ search: search.value });
        categories.value = categoryStore.categories;
    } catch (err) {
        throw err;
    } finally {
        isLoading.value = false;
    }
};

onMounted(async () => await fetchCategories());

watch(search, () => {
    clearTimeout(timeout);
    timeout = setTimeout(async () => {
        await fetchCategories();
    }, 500);
});

// ================= DELETE =================
const showDeleteModal = ref(false);
const selectedCategoryId = ref(null);

const openDeleteModal = (id) => {
    selectedCategoryId.value = id;
    showDeleteModal.value = true;
};

const confirmDelete = async () => {
    if (!selectedCategoryId.value) return

    try {
        isLoading.value = true
        await categoryStore.deleteCategory(selectedCategoryId.value)
        categories.value = categories.value.filter(
            category => category.id !== selectedCategoryId.value
        )
        showDeleteModal.value = false
        selectedCategoryId.value = null
    } catch (err) {
        throw err
    } finally {
        isLoading.value = false
    }
};

// ================= EDIT =================
const showEditModal = ref(false);
const selectedCategory = ref(null);
const editName = ref("");
const editDescription = ref("");

const openEditModal = (id) => {
    const category = categories.value.find((c) => c.id === id);
    if (category) {
        selectedCategory.value = category;
        editName.value = category.name;
        editDescription.value = category.description;
        showEditModal.value = true;
    }
};

const confirmEdit = async () => {
    // await categoryStore.updateCategory(selectedCategory.value.id, {
    //     name: editName.value,
    //     description: editDescription.value,
    // });

    // selectedCategory.value.name = editName.value;
    // selectedCategory.value.description = editDescription.value;
    // showEditModal.value = false;
    //
    if (!selectedCategory.value || !editName.value || !editDescription.value) return;

    try {
        isLoading.value = true;
        // send payload to backend
        // const res = await categoryStore.updateCategory({
        //     name: editName.value,
        //     description: editDescription.value,
        // });

        await categoryStore.updateCategory(selectedCategory.value.id, {name: editName.value, description: editDescription.value})

        // res.data.data contains the newly created category
        // categories.value.unshift(res.data.data);

        const index = categories.value.findIndex(c => c.id === selectedCategory.value.id)
        if (index !== -1) {
            categories.value[index].name = editName.value
            categories.value[index].description = editDescription.value
        }

        showEditModal.value = false;
        editName.value = "";
        editDescription.value = "";
    } catch (err) {
        // console.error("Create category failed:", err.response?.data || err);
        throw err
    } finally{ 
        isLoading.value = false;
    }
};

// ================= CREATE =================
const showCreateModal = ref(false);
const newCategoryName = ref("");
const newCategoryDescription = ref("");

const openCreateModal = () => {
    newCategoryName.value = "";
    newCategoryDescription.value = "";
    showCreateModal.value = true;
};

const confirmCreate = async () => {
    if (!newCategoryName.value.trim() || !newCategoryDescription.value.trim()) return;

    try {
        isLoading.value = true;
        // send payload to backend
        const res = await categoryStore.createCategory({
            name: newCategoryName.value,
            description: newCategoryDescription.value,
        });

        // res.data.data contains the newly created category
        // categories.value.unshift(res.data.data);

        if (res.result) {
            categories.value.push(res.data)
            showCreateModal.value = false;
            newCategoryName.value = "";
            newCategoryDescription.value = "";
        }

    } catch (err) {
        // console.error("Create category failed:", err.response?.data || err);
        throw err
    } finally {
        isLoading.value = false
    }
};


</script>

<template>
    <div class="container my-5">
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h2 class="fw-bold">Categories</h2>
            <BaseButton variant="dark" @clicked="openCreateModal">
                Create category
            </BaseButton>
        </div>

        <BaseInput v-model="search" placeholder="Search category..." class="mb-4" />

        <BaseTable :columns="columns" :items="categories" :isLoading="isLoading" @edit="openEditModal"
            @delete="openDeleteModal" />

        <!-- DELETE MODAL -->
        <BaseModal :isOpen="showDeleteModal" title="Confirm Delete" @close="showDeleteModal = false">
            <p>Are you sure you want to delete this category?</p>
            <div class="d-flex justify-content-end gap-2 mt-3">
                <BaseButton variant="secondary" @clicked="showDeleteModal = false">
                    Cancel
                </BaseButton>
                <BaseButton variant="danger" :isLoading="isLoading" @clicked="confirmDelete">
                    Delete
                </BaseButton>
            </div>
        </BaseModal>

        <!-- EDIT MODAL -->
        <BaseModal :isOpen="showEditModal" title="Edit Category" @close="showEditModal = false">
            <input v-model="editName" class="form-control mb-3" />
            <input v-model="editDescription" class="form-control" />
            <div class="d-flex justify-content-end gap-2 mt-3">
                <BaseButton variant="secondary" @clicked="showEditModal = false">
                    Cancel
                </BaseButton>
                <BaseButton variant="primary" :isLoading="isLoading" @clicked="confirmEdit">
                    Save
                </BaseButton>
            </div>
        </BaseModal>

        <!-- CREATE MODAL -->
        <BaseModal :isOpen="showCreateModal" title="Create Category" @close="showCreateModal = false">
            <input v-model="newCategoryName" class="form-control mb-3" />
            <input v-model="newCategoryDescription" class="form-control" />
            <div class="d-flex justify-content-end gap-2 mt-3">
                <BaseButton variant="secondary" @clicked="showCreateModal = false">
                    Cancel
                </BaseButton>
                <BaseButton variant="primary" :isLoading="isLoading" @clicked="confirmCreate">
                    Create
                </BaseButton>
            </div>
        </BaseModal>
    </div>
</template>

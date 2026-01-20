<script setup>
    defineProps({
        columns: {
            type: Array,
            required: true,
        },
        items: {
            type: Array,
            default: () => [],
        },
        isLoading: {
            type: Boolean,
            default: false,
        },
    })

defineEmits(["edit", "delete"])
</script>

<template>
    <table class="table align-middle border">
        <!-- Table Header -->
        <thead class="table-light">
            <tr>
                <th v-for="col in columns" :key="col.key">{{ col.label }}</th>
                <th class="text-center">Actions</th>
            </tr>
        </thead>

        <tbody>
            <!-- 1️⃣ Loading state -->
            <tr v-if="isLoading" >
                <td v-for="n in 5" :key="n" :colspan="columns.length + 1">
                    <div class="placeholder-glow">
                        <span class="placeholder bg-secondary rounded-1 col-12"></span>
                    </div>
                </td>
            </tr>

            <!-- 2️⃣ No data state: show message if items array is empty -->
            <tr v-else-if="!items.length">
                <td :colspan="columns.length + 1" class="text-center py-5">
                    <p class="fw-semibold mb-0">No data found</p>
                </td>
            </tr>

            <!-- 3️⃣ Data rows -->
            <tr v-else v-for="item in items" :key="item.id">
                <td v-for="col in columns" :key="col.key">
                    <slot :name="`column-${col.key}`" :item="item">
                        {{ item[col.key] }}

                    </slot>
                </td>

                <!-- Actions column -->
                <td class="text-center">
                    <button class="btn border-0 me-2 text-primary" @click="$emit('edit', item.id)">
                        <i class="bi bi-pencil-square"></i>
                    </button>

                    <button class="btn btn-sm border-0 text-danger" @click="$emit('delete', item.id)">
                        <i class="bi bi-trash3"></i>
                    </button>
                </td>
            </tr>
        </tbody>
    </table>
</template>


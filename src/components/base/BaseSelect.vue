<script setup>
const emit = defineEmits(["update:modelValue", 'change']);

const props = defineProps({
    label: String,
    modelValue: [String, Number],
    options: {
        type: Array,
        default: () => [],
    },
});

const onSelect = (event) => {
    emit('update:modelValue', event.target.value)
    emit('change')
}
</script>

<template>
    <div class="mb-3">
        <label class="form-label">{{ label }}</label>

        <select class="form-select" 
        :value="modelValue" 
        :class="{ 'is-invalid': error }"
        @change="onSelect"
        >
            <option selected value="" disabled>Select category</option>

            <option v-for="item in options" :key="item.id" :value="item.id">
                {{ item.name }}
            </option>
        </select>
        <div v-if="error" class="invalid-feedback">
            {{ error }}
        </div>

    </div>
</template>

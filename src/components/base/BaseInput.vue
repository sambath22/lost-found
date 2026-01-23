<script setup>
const emit = defineEmits(['update:modelValue', 'input', 'change'])
const props = defineProps({
    label: {
        type: String,
        default: ''
    },
    type: {
        type: String,
        default: 'text'
    },
    placeholder: {
        type: String,
        default: ''
    },
    isDisabled: {
        type: Boolean,
        default: false
    },
    error: {
        type: String,
        default: ''
    },
    modelValue: {
        type: [String, Number],
        default: ''
    }
});

const onInput = (event) => {
    emit('update:modelValue', event.target.value)
    emit('input')
}

const onChange = (event) => {
    emit('change', event)
}
</script>

<template>
    <div class="mb-3">
        <label class="form-label">
            {{ label }}
        </label>

        <input v-if="type === 'file'" class="form-control" 
        :type="type" 
        :class="{ 'is-invalid': error }" 
        :placeholder="placeholder"
        :disabled="isDisabled" 
        :value="modelValue"
        @change="onChange"/>

        <input v-else class="form-control" 
        :type="type" 
        :class="{ 'is-invalid': error }" 
        :placeholder="placeholder"
        :disabled="isDisabled" 
        :value="modelValue"
        @input="onInput"/>
        <div v-if="error" class="invalid-feedback">
            {{ error }}
        </div>
    </div>
</template>

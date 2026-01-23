<script setup>
const props = defineProps({
    variant: {
        type: String,
        default: "primary",
    },
    isLoading: {
        type: Boolean,
        default: false,
    },
    isDisabled:{
        type: Boolean,
        default: false
    },
    type: {
        type: String,
        default: 'button'
    }
});
</script>

<template>
    <button :class="`btn btn-${variant}`" :type="type" :disabled="isDisabled || isLoading" @click="$emit('clicked')">
        <span v-if="isLoading" class="spinner-border spinner-border-sm me-2"></span>
        <slot></slot>
    </button>
</template>

<style scoped>
.btn {
    font-weight: 600;
    border-radius: 0.5rem;
}

.btn-primary {
    background-color: #25397e;
    border-color: #25397e;
    color: #fff;
}
</style>

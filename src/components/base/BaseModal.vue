<!-- components/base/BaseModal.vue -->
<script setup>
const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: ''
  },
  icon: {
    type: String,
    default : ''
  }
})

const emit = defineEmits(['close'])
</script>

<template>
  <div v-if="isOpen" class="modal-backdrop-custom">
    <div class="modal-custom">
      <!-- Header -->
      <div class="modal-header">
        <h5 class="modal-title">{{ title }}</h5>
        <button class="btn-close" @click="emit('close')"></button>
      </div>

      <!-- Body (slot) -->
      <div class="modal-body">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-backdrop-custom {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1050;
}

.modal-custom {
  background: #fff;
  width: 400px;
  border-radius: 8px;
  overflow: hidden;
}

.modal-header {
  padding: 1rem;
  border-bottom: 1px solid #ddd;
  display: flex;
  justify-content: space-between;
}

.modal-body {
  padding: 1rem;
}
</style>

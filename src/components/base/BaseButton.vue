<template>
  <button
    :class="`btn btn_${variant} `"
    :disabled="isDisabled || isLoading"
    :type="type"
    @click="$emit('click')"
  >
  <span v-if="isLoading" class="spinner-border spinner-border-sm me-3"></span>
  <span v-if="icon" :class="`bi bi-${icon} me-2`"></span>
    <slot></slot>
  </button>
</template>
<script setup>
defineProps({
    icon:{ 
    type: String,
    default: null,
    },
  variant: {
    type: String,
    default: "primary",
  },
  type: {
    type: String,
    default: "button",
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  isDisabled: {
    type: Boolean,
    default: false,
  },
});
defineEmits(["click"]);
</script>

<!-- How to use baseButton  -->
 <!-- <BaseButton icon="pencil-square" variant="warning" isDisabled @click="isClose">Edit</BaseButton> -->

<style scoped>
.btn{
    border-radius: 12px;
    padding: 10px 20px;
    font-size: 14px;
    font-weight: 600;
    color: white !important;
    text-decoration: none !important;
}
.btn:hover{
    opacity: 0.8;
    transition: 0.2s;
}
.btn_primary{
    background-color: var(--primary-color) !important;
    box-shadow: var(--primary-color-shadow)0px 1px 2px 0px, var(--primary-color-shadow) 0px 1px 3px 1px;
}
.btn_secondary{
    background: var(--secondary-color) !important;
    box-shadow: var(--secondary-color-shadow)0px 1px 2px 0px, var(--secondary-color-shadow) 0px 1px 3px 1px;
}
.btn_danger{
    background: rgb(238, 36, 36) !important;
    box-shadow: rgb(238, 36, 36, 0.3) 0px 1px 2px 0px, rgb(238, 36, 36, 0.3) 0px 1px 3px 1px;
}
.btn_warning{
    background: rgb(255, 184, 78) !important;
    box-shadow: rgb(255, 184, 78, 0.3) 0px 1px 2px 0px, rgb(255, 184, 78, 0.3) 0px 1px 3px 1px;
}
.btn_success{
    background: rgb(45, 219, 111) !important;
    box-shadow: rgb(45, 219, 111, 0.3) 0px 1px 2px 0px, rgb(45, 219, 111, 0.3) 0px 1px 3px 1px;
}
.btn_cancel{
    background: rgb(210, 210, 210) !important;
    box-shadow: rgba(210, 210, 210, 0.3) 0px 1px 2px 0px, rgba(210, 210, 210, 0.3) 0px 1px 3px 1px;
}
</style>
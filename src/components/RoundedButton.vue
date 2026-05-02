<template>
  <div>
    <button @click="$emit('purchase')"
      :class="['rounded-full  px-3 py-1 cursor-pointer', variants[variant] ?? variants.default]">
      <slot></slot>
    </button>
  </div>
</template>

<script setup>

const variants = {
  default: 'border border-gray-200 hover:bg-gray-100',
  danger: 'border border-red-500 text-red-500 hover:bg-red-100',
}

defineProps({
  variant: {
    type: String,
    default: 'default',
  },
})

defineEmits(['purchase'])
</script>

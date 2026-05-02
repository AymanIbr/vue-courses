<template>
  <!-- Slot Name -->
  <RoundedCard>

    <div v-if="$slots.header" class="text-medium p-4 border-b border-gray-200">
      <slot name="header"></slot>
    </div>

    <div :class="{ 'p-4': true, 'border-b border-gray-200': $slots.footer }">
      <slot></slot>
    </div>

    <div v-if="$slots.footer" class="p-4">
      <slot name="footer"></slot>
    </div>

  </RoundedCard>

</template>


<script setup>
import RoundedCard from './RoundedCard.vue'
</script>

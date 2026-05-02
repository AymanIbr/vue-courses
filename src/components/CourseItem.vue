<template>
  <!-- <div class="bg-white border border-gray-200 rounded-md">
    <h3 class="text-medium p-4 border-b border-gray-200">{{ title }}</h3>
    <p class="text-medium border-b border-gray-200 p-4">${{ price }}</p>
    <p class="text-medium p-4">{{ description }}</p> -->

  <!-- <div class="flex justify-end p-4"> -->
  <!-- 2- -->
  <!-- <button
      @click="$emit('purchase')"
      class="rounded-full border border-gray-200 px-3 py-1 cursor-pointer hover:bg-gray-100">
      Purchase
    </button>
    </div>
  </div> -->

  <!--
  1- use RoundedCard component slot
   -->
  <!-- <RoundedCard>
    <h3 class="text-medium p-4 border-b border-gray-200">{{ title }}</h3>
    <p class="text-medium border-b border-gray-200 p-4">${{ price }}</p>
    <p class="text-medium p-4">{{ description }}</p>

    <div class="flex justify-end p-4"> -->
  <!-- 2- -->
  <!-- <button
      @click="$emit('purchase')"
      class="rounded-full border border-gray-200 px-3 py-1 cursor-pointer hover:bg-gray-100">
      Purchase
    </button>
    </div>
  </RoundedCard> -->

  <!-- Use CardSections component -->

  <CardSections>
    <template #header>{{ title }}</template>

    <template #default>{{ price }}</template>

    <template #footer>
     <div class="flex justify-between">
       <p class="text-medium ">{{ description }}</p>
        <RoundedButton @purchase="$emit('purchase')">Purchase</RoundedButton>
     </div>
    </template>
  </CardSections>

</template>

<script setup>
import RoundedCard from './RoundedCard.vue'
import CardSections from './CardSections.vue'
import RoundedButton from './RoundedButton.vue';

defineProps({
  title: String,
  price: Number,
  description: String,
})

// 1-
defineEmits(['purchase'])

</script>


<!--
  emit : child to parent communication
  1- defineEmits() : define the events that the component can emit
-->


<!--
  slot : use slot to create reusable components that can accept different content
  1- use <slot> to define a slot in the component
  2- use <template #slotName> to provide content for the slot when using the component
    slot don't accept data, it's just a placeholder for content that will be provided by the parent component

-->

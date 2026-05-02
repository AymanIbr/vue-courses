<template>

  <!-- <RoundedCard>
  </RoundedCard> -->

  <CardSections>
    <div class="flex justify-between items-center">
      <div>{{ title }}</div>
      <!-- <div>{{ status }}</div> -->
       <div>
        <component :is="icon" :class="pending ? 'animate-spin' : 'text-green-500'" />
       </div>
      <RoundedButton variant="danger" @click="$emit('report')">Report</RoundedButton>
    </div>
  </CardSections>


</template>

<script setup>
import RoundedCard from './RoundedCard.vue'
import CardSections from './CardSections.vue';
import RoundedButton from './RoundedButton.vue';
import { LoaderCircle, Check } from '@lucide/vue';
import { computed } from 'vue';

const props = defineProps({
  title: String,
  status: String
})

const pending = computed(() => props.status === 'pending');
const icon = computed(() => pending.value ? LoaderCircle : Check);

defineEmits(['report'])

</script>

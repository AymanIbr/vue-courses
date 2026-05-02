<template>
   <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
      <SkeletonBookItem v-if="loading" v-for="i in 4" :key="i"></SkeletonBookItem>

      <BookingItem @report="reportCourse(book.id)" v-else v-for="(book) in bookings" :key="book.id" :title="book.title" :status="book.status" />
    </div>
</template>
<script setup>
import { onMounted } from 'vue';
import SkeletonBookItem from './SkeletonBookItem.vue';
import BookingItem from './BookingItem.vue';
import useBookings from '@/Composables/useBooking';

// import composable
const {loading, getBookings, bookings, reportCourse} = useBookings()


onMounted(() => {
  getBookings()
})
</script>

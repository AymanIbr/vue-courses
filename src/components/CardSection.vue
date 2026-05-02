<template>
  <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
    <SkeletonCourseItem v-for="i in 4" :key="i"></SkeletonCourseItem>
  </div>
  <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    <!--
      3- @purchase
      -->
    <CourseItem v-for="course in courses" :key="course.id" :title="course.title" :price="course.price"
      :description="course.description" @purchase="registerCourse(course)" />
  </div>
</template>


<script setup>
import CourseItem from './CourseItem.vue'
import { onMounted, ref } from 'vue';
import SkeletonCourseItem from './SkeletonCourseItem.vue';
import useBookings from '@/Composables/useBooking';

const {loading, registerCourse} = useBookings()


const courses = ref([])


const getCourses = async () => {
  loading.value = true
  try {
    const res = await fetch(' http://localhost:3001/courses')
    courses.value = await res.json()
  } finally {
    loading.value = false
  }
}



onMounted(() => {
  getCourses()
})

</script>

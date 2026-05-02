import { ref } from "vue";


const loading = ref(false)
const bookings = ref([])
export default function useBookings() {

const getBookings = async () => {
  loading.value = true
  try {
    const res = await fetch('http://localhost:3001/bookings')
    bookings.value = await res.json()
  } finally {
    loading.value = false
  }
}



const registerCourse = async (course) => {

  if (bookings.value.some((b) => b.id === course.id)) {
    alert("You have already booked this course")
    return
  }

  const newCourse = {
    id: course.id,
    title: course.title,
    price: course.price,
    description: course.description,
    status: "pending"
  }

  bookings.value.push(newCourse)

  try {
    const res = await fetch("http://localhost:3001/bookings", {
      method: "Post",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...newCourse,  // ...newCourse passes all the properties of newCourse object to the body of the request
        status: 'confirmed'
      })
    })

    if (res.ok) {
      const index = bookings.value.findIndex((b) => b.id === newCourse.id)
      bookings.value[index] = await res.json()

    } else {
      bookings.value = bookings.value.filter((b) => b.id !== newCourse.id)
      return
    }


  } catch (e) {
    console.log(e);
    bookings.value = bookings.value.filter((b) => b.id !== newCourse.id)
  }

}


const reportCourse = async (courseId) => {
  const index = bookings.value.findIndex((b) => b.id === courseId)
  const toBeDeleted = bookings.value[index]
  bookings.value.splice(index, 1)

  try {
    const res = await fetch(`http://localhost:3001/bookings/${courseId}`, {
      method: "DELETE"
    })

    if (!res.ok) {
      throw new Error("Failed to report the course")
    }
  } catch (e) {
    console.error(e)
    bookings.value.splice(index, 0, toBeDeleted)
  }
}



  return {
    loading,
    bookings,
    getBookings,
    registerCourse,
    reportCourse
  }
}

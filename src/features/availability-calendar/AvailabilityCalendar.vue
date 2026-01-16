<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useApi } from '@/services/api'
import type { CalendarDay } from '@/models/calendar'
import CreateReservationModal from '@/components/CreateReservationModal.vue'

const showModal = ref(false)
const selectedDate = ref("")

const api = useApi()

// YEAR + MONTH
const currentYear = ref(new Date().getFullYear())
const currentMonth = ref(new Date().getMonth())

// DATA
const calendarDays = ref<CalendarDay[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

// MONTH LABELS
const monthNames = [
  "January","February","March","April","May",
  "June","July","August","September","October","November","December"
]

// LOAD MONTH
const loadMonth = async () => {
  try {
    loading.value = true
    calendarDays.value = await api.getAvailabilityCalendar(
      currentYear.value,
      currentMonth.value
    )
  } catch (err) {
    console.error(err)
    error.value = "Failed to load calendar"
  } finally {
    loading.value = false
  }
}

// PREV MONTH
const prevMonth = () => {
  if (currentMonth.value === 0) {
    currentMonth.value = 11
    currentYear.value--
  } else {
    currentMonth.value--
  }
  loadMonth()
}

// NEXT MONTH
const nextMonth = () => {
  if (currentMonth.value === 11) {
    currentMonth.value = 0
    currentYear.value++
  } else {
    currentMonth.value++
  }
  loadMonth()
}
const openModal = (date: string) => {
  selectedDate.value = date
  showModal.value = true
}


// INITIAL LOAD
onMounted(loadMonth)
</script>

<template>
  <div class="availability-calendar">

    <div class="header">
      <button @click="prevMonth">❮</button>
      <h2>{{ monthNames[currentMonth] }} {{ currentYear }}</h2>
      <button @click="nextMonth">❯</button>
    </div>

    <div v-if="loading" class="loading">Loading calendar...</div>
    <div v-if="error" class="error">{{ error }}</div>

    <div v-if="!loading && !error" class="calendar-grid">

      <div class="day-label" 
           v-for="d in ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']" 
           :key="d">
        {{ d }}
      </div>

      <div
        v-for="day in calendarDays"
        :key="day.id"
        class="day"
        :class="{ available: day.available, booked: !day.available }"
        @click="day.available && openModal(day.date)"
      >
        {{ day.id }}
      </div>

    </div>

    <CreateReservationModal
      :show="showModal"
      :date="selectedDate"
      @close="showModal = false"
      @created="loadMonth"
    />

  </div>
</template>


<style scoped src="./availability-calendar.scss"></style>

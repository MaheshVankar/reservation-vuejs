<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useApi } from '@/services/api'
import EquipmentHistory from '../equipment-history/EquipmentHistory.vue'
import ReservationList from '../reservation-list/ReservationList.vue'
import AvailabilityCalendar from '../availability-calendar/AvailabilityCalendar.vue'

// state
const items = ref([])

// API service
const api = useApi()

// load data
const load = async () => {
  try {
    const data = await api.getDashboardData()
    items.value = data
  } catch (err) {
    console.error("Dashboard load error:", err)
  }
}

onMounted(load)
</script>

<template>
  <div class="dashboard">
    <h2>Dashboard</h2>

    <div v-if="items.length === 0" class="empty-state">
      No data found.
    </div>

    <!-- <div v-else class="list">
      <div 
        v-for="item in items" 
        :key="item.id" 
        class="list-item"
      >
        <h3>{{ item.title }}</h3>
        <p>{{ item.description }}</p>
      </div>
    </div> -->
    <EquipmentHistory />
    <ReservationList />
    <AvailabilityCalendar />
  </div>
</template>

<style scoped src="./dashboard.scss"></style>

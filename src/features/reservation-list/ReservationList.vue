<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useApi } from '@/services/api'
import { formatDate } from '@/utils/formatDate'

const api = useApi()

const reservations = ref([])
const loading = ref(true)
const error = ref<string | null>(null)

const loadReservations = async () => {
  try {
    loading.value = true
    reservations.value = await api.getReservationList()
  } catch (err) {
    console.error("Reservation list load error:", err)
    error.value = "Failed to load reservations."
  } finally {
    loading.value = false
  }
}

const resetReservations = () => {
  if (confirm("Are you sure you want to delete ALL reservations?")) {
    localStorage.removeItem("reservations")
    reservations.value = []
  }
}

onMounted(loadReservations)
</script>

<template>
  <div class="reservation-list">
    <h2>Reservation List</h2>

    <button class="reset-btn" @click="resetReservations">
      Reset Reservations
    </button>

    <div v-if="loading" class="loading">Loading reservations...</div>
    <div v-if="error" class="error">{{ error }}</div>

    <table v-if="!loading && !error && reservations.length" class="reservation-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>User</th>
          <th>Date</th>
          <th>Equipment</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="res in reservations" :key="res.id">
          <td>{{ res.id }}</td>
          <td>{{ res.user }}</td>
          <td>{{ formatDate(res.date) }}</td>
          <td>{{ res.equipment }}</td>
          <td>{{ res.status }}</td>
        </tr>
      </tbody>
    </table>

    <p v-if="!loading && !error && reservations.length === 0">
      No reservations found.
    </p>
  </div>
</template>

<style scoped src="./reservation-list.scss"></style>

<style scoped>
.reset-btn {
  background: #cc0000;
  color: white;
  padding: 8px 14px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 15px;
}

.reset-btn:hover {
  opacity: 0.8;
}
</style>

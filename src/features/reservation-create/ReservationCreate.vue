<script setup lang="ts">
import { ref } from 'vue'
import { useApi } from '@/services/api'

// --- form state ---
const user = ref('')
const date = ref('')
const equipment = ref('')
const notes = ref('')

// UI state
const loading = ref(false)
const success = ref(false)
const error = ref<string | null>(null)

const api = useApi()

// --- submit reservation ---
const submitReservation = async () => {
  if (!user.value || !date.value || !equipment.value) {
    error.value = "All required fields must be filled."
    return
  }

  try {
    loading.value = true
    error.value = null
    success.value = false

    await api.createReservation({
      user: user.value,
      date: date.value,
      equipment: equipment.value,
      notes: notes.value
    })
    

    success.value = true
    resetForm()

  } catch (err) {
    console.error("Reservation create error:", err)
    error.value = "Failed to create reservation."
  } finally {
    loading.value = false
  }
}


// reset after submit
const resetForm = () => {
  user.value = ''
  date.value = ''
  equipment.value = ''
  notes.value = ''
}
</script>

<template>
  <div class="reservation-create">
    <h2>Create Reservation</h2>

    <div v-if="success" class="success">
      Reservation successfully created!
    </div>

    <div v-if="error" class="error">
      {{ error }}
    </div>

    <form @submit.prevent="submitReservation">

      <label>User *</label>
      <input v-model="user" type="text" placeholder="Enter user name" />

      <label>Date *</label>
      <input v-model="date" type="date" />

      <label>Equipment *</label>
      <input v-model="equipment" type="text" placeholder="Equipment name" />

      <label>Notes</label>
      <textarea v-model="notes" placeholder="Optional notes"></textarea>

      <button type="submit" :disabled="loading">
        {{ loading ? "Saving..." : "Create Reservation" }}
      </button>

    </form>
  </div>
</template>

<style scoped src="./reservation-create.scss"></style>

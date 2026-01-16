<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useApi } from '@/services/api'
import { formatDate } from '@/utils/formatDate'

const api = useApi()

const history = ref([])
const loading = ref(true)
const error = ref<string | null>(null)

const loadHistory = async () => {
  try {
    loading.value = true
    history.value = await api.getEquipmentHistory()
  } catch (err) {
    console.error(err)
    error.value = "Failed to load history"
  } finally {
    loading.value = false
  }
}

onMounted(loadHistory)
const resetHistory = () => {
  localStorage.removeItem("equipmentHistory")
  history.value = []
}

</script>

<template>
  <div class="equipment-history">
    <h2>Equipment History</h2>

    <div v-if="loading" class="loading">Loading...</div>
    <div v-if="error" class="error">{{ error }}</div>
    <button class="reset-btn" @click="resetHistory">
  Reset History
</button>


    <table v-if="!loading && !error" class="history-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Equipment</th>
          <th>User</th>
          <th>Date</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="item in history" :key="item.id">
          <td>{{ item.id }}</td>
          <td>{{ item.equipment }}</td>
          <td>{{ item.user }}</td>
          <td>{{ formatDate(item.date) }}</td>
          <td>{{ item.action }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped src="./equipment-history.scss"></style>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useApi } from '@/services/api'

// state
const notifications = ref([])
const loading = ref(true)
const error = ref<string | null>(null)

// form state
const email = ref('')
const enabled = ref(false)

const api = useApi()

// load settings
const loadSettings = async () => {
  try {
    loading.value = true
    const data = await api.getEmailSettings()
    email.value = data.email
    enabled.value = data.enabled
  } catch (err) {
    console.error("Email setting load error:", err)
    error.value = "Failed to load email settings."
  } finally {
    loading.value = false
  }
}

// update settings
const saveSettings = async () => {
  try {
    loading.value = true
    error.value = null

    await api.updateEmailSettings({
      email: email.value,
      enabled: enabled.value
    })
  } catch (err) {
    console.error("Email setting update error:", err)
    error.value = "Failed to update email settings."
  } finally {
    loading.value = false
  }
}

onMounted(loadSettings)
</script>

<template>
  <div class="email-notification">
    <h2>Email Notification Settings</h2>

    <div v-if="loading" class="loading">Loading...</div>
    <div v-if="error" class="error">{{ error }}</div>

    <form v-if="!loading && !error" @submit.prevent="saveSettings">

      <label>Email Address</label>
      <input 
        v-model="email" 
        type="email" 
        placeholder="Enter notification email"
      />

      <label class="checkbox">
        <input type="checkbox" v-model="enabled" />
        Enable Notifications
      </label>

      <button :disabled="loading" type="submit">
        {{ loading ? 'Saving...' : 'Save Settings' }}
      </button>
    </form>
  </div>
</template>

<style scoped src="./email-notification.scss"></style>

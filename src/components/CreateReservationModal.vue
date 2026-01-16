<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { useApi } from '@/services/api'

const props = defineProps<{
  show: boolean
  date: string
}>()

const emit = defineEmits(['close', 'created'])

const api = useApi()

// FORM FIELDS
const user = ref("")
const equipment = ref("")
const notes = ref("")

const loading = ref(false)
const error = ref<string | null>(null)

// Reset form when modal opens
watch(() => props.show, (opened) => {
  if (opened) {
    user.value = ""
    equipment.value = ""
    notes.value = ""
    error.value = null
  }
})

// Validate required fields
const isValid = computed(() => {
  return (
    user.value.trim() !== "" &&
    equipment.value.trim() !== ""
  )
})

const submitReservation = async () => {
  if (!isValid.value) {
    error.value = "Please fill all required fields."
    return
  }

  try {
    loading.value = true
    error.value = null

    const payload = {
      id: Date.now(),
      user: user.value,
      equipment: equipment.value,
      date: props.date,
      notes: notes.value,
      status: "Booked"
    }

    await api.createReservation(payload)

    emit("created")
    emit("close")
  } catch (err) {
    console.error(err)
    error.value = "Failed to create reservation."
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div v-if="show" class="custom-modal-backdrop">
    <div class="custom-modal">

      <h2>Create Reservation</h2>

      <p>Selected Date: <strong>{{ props.date }}</strong></p>

      <div class="form">

        <label>User <span class="req">*</span></label>
        <input v-model="user" type="text" placeholder="Enter user name" />

        <label>Equipment <span class="req">*</span></label>
        <input v-model="equipment" type="text" placeholder="Enter equipment" />

        <label>Notes</label>
        <textarea v-model="notes" placeholder="Additional notes"></textarea>

        <p v-if="error" class="error">{{ error }}</p>

        <div class="buttons">
          <button class="cancel" @click="emit('close')" :disabled="loading">
            Cancel
          </button>

          <button 
            class="create"
            @click="submitReservation"
            :disabled="!isValid || loading"
          >
            {{ loading ? "Saving..." : "Create Reservation" }}
          </button>
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
.custom-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999; /* forces above bootstrap */
}

.custom-modal {
  width: 520px;
  background: white;
  padding: 25px;
  border-radius: 12px;
  position: relative;
  z-index: 10000;
}


.form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.req {
  color: red;
}

input, textarea {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  width: 100%;
}

textarea {
  min-height: 80px;
}

.error {
  color: red;
  font-weight: bold;
}

.buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
}

.cancel {
  background: #777;
  color: white;
  padding: 10px 18px;
  border-radius: 6px;
  border: none;
}

.create {
  background: #28a745;
  color: white;
  padding: 10px 18px;
  border-radius: 6px;
  border: none;
  &:disabled {
    background: #94d3a2;
  }
}
</style>

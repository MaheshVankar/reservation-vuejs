<script setup lang="ts">
import { ref } from 'vue'
import { useSidebar } from '@/services/sidebar'

// state from sidebar composable
const { isOpen, toggleSidebar } = useSidebar()

</script>

<template>
  <header class="app-header">
    <div class="left">
      <button class="menu-btn" @click="toggleSidebar">
        ☰
      </button>

      <h1 class="title">App Header</h1>
    </div>

    <div class="right">
      <router-link to="/" class="nav-link">Dashboard</router-link>
      <router-link to="/reservations" class="nav-link">Reservations</router-link>
      <router-link to="/availability-calendar" class="nav-link">Calendar</router-link>
      <router-link to="/email-notification" class="nav-link">Notifications</router-link>
    </div>
  </header>
</template>

<style scoped src="./header.scss"></style>

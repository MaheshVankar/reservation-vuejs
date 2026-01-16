<script setup lang="ts">
import Header from '@/layout/header/Header.vue'
import Footer from '@/layout/footer/Footer.vue'
import { useSidebar } from '@/services/sidebar'

const { isOpen } = useSidebar()
</script>

<template>
  <div class="shell">
    <Header />

    <aside class="sidebar" :class="{ open: isOpen }">
      <nav>
        <router-link to="/">Dashboard</router-link>
        <router-link to="/reservations">Reservations</router-link>
        <router-link to="/reservations/create">Create Reservation</router-link>
        <router-link to="/availability-calendar">Availability Calendar</router-link>
        <router-link to="/email-notification">Email Notification</router-link>
        <router-link to="/equipment-history">Equipment History</router-link>
      </nav>
    </aside>

    <main class="content">
      <router-view />
    </main>

    <!-- <Footer /> -->
  </div>
</template>

<style scoped src="./shell.scss"></style>

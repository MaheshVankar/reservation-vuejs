import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: () => import('@/features/dashboard/Dashboard.vue')
    },
    {
  path: '/availability-calendar',
  component: () => import('@/features/availability-calendar/AvailabilityCalendar.vue')
},
{
  path: '/reservations',
  component: () => import('@/features/reservation-list/ReservationList.vue')
},
{
  path: '/reservations/create',
  component: () => import('@/features/reservation-create/ReservationCreate.vue')
},
{
  path: '/email-notification',
  component: () => import('@/features/email-notification/EmailNotification.vue')
},
{
  path: '/equipment-history',
  component: () => import('@/features/equipment-history/EquipmentHistory.vue')
}





  ]
})

export default router

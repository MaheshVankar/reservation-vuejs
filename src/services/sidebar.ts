import { ref } from 'vue'

const isOpen = ref(false)

export function useSidebar() {
  const toggleSidebar = () => (isOpen.value = !isOpen.value)
  const openSidebar = () => (isOpen.value = true)
  const closeSidebar = () => (isOpen.value = false)

  return {
    isOpen,
    toggleSidebar,
    openSidebar,
    closeSidebar
  }
}

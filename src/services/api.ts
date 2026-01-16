// src/services/api.ts - LOCALSTORAGE VERSION
export function useApi() {

  // ----- DASHBOARD -----
const getDashboardData = async () => {
  const stored = localStorage.getItem("dashboard")

  if (!stored) {
    const seed = [
      { id: 1, title: "Item 1", description: "First dashboard item" },
      { id: 2, title: "Item 2", description: "Second dashboard item" }
    ]
    localStorage.setItem("dashboard", JSON.stringify(seed))
    return seed
  }

  return JSON.parse(stored)
}


  // ----- RESERVATION LIST -----
  const getReservationList = async () => {
    const stored = localStorage.getItem("reservations")
    return stored ? JSON.parse(stored) : []
  }

  // ----- CREATE RESERVATION -----
  const createReservation = async (payload: any) => {
    const stored = localStorage.getItem("reservations")
    const list = stored ? JSON.parse(stored) : []

    payload.id = Date.now()
    list.push(payload)

    localStorage.setItem("reservations", JSON.stringify(list))
    return payload
  }

  // ----- CALENDAR -----
const getAvailabilityCalendar = async (year: number, month: number) => {
  // Get reservations
  const storedRes = localStorage.getItem("reservations")
  const reservations = storedRes ? JSON.parse(storedRes) : []

  // First day of month
  const start = new Date(year, month, 1)
  const end = new Date(year, month + 1, 0)

  const days = []

  for (let d = start.getDate(); d <= end.getDate(); d++) {
    const dateString = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`

    const isBooked = reservations.some(r => r.date === dateString)

    days.push({
      id: d,
      date: dateString,
      available: !isBooked
    })
  }

  return days
}



  // ----- EMAIL SETTINGS -----
  const getEmailSettings = async () => {
    const stored = localStorage.getItem("emailSettings")
    return stored ? JSON.parse(stored) : { email: "", enabled: false }
  }

  const updateEmailSettings = async (payload: any) => {
    localStorage.setItem("emailSettings", JSON.stringify(payload))
    return payload
  }

  // ----- EQUIPMENT HISTORY -----
const getEquipmentHistory = async () => {
  const stored = localStorage.getItem("equipmentHistory")

  if (!stored) {
    const seed = [
      {
        id: 1,
        equipment: "Camera A",
        user: "John Doe",
        date: "2026-01-04",
        action: "Checked Out"
      },
      {
        id: 2,
        equipment: "Tripod B",
        user: "Sarah Miller",
        date: "2026-01-05",
        action: "Returned"
      },
      {
        id: 3,
        equipment: "Light Kit C",
        user: "Adam Smith",
        date: "2026-01-05",
        action: "Checked Out"
      }
    ]

    localStorage.setItem("equipmentHistory", JSON.stringify(seed))
    return seed
  }

  return JSON.parse(stored)
}


return {
  getDashboardData,
  getReservationList,
  createReservation,
  getAvailabilityCalendar,
  getEmailSettings,
  updateEmailSettings,
  getEquipmentHistory
}

}

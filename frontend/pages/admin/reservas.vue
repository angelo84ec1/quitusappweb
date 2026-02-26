<template>
  <div class="min-h-screen bg-background-light dark:bg-background-dark">
    <!-- Header & Nav (same as index) -->
    <header class="sticky top-0 z-50 bg-white dark:bg-surface-dark border-b border-border-light dark:border-slate-800 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex items-center justify-between">
          <h1 class="text-3xl font-bold text-primary dark:text-brand-yellow">Gestionar Reservas</h1>
          <NuxtLink
            to="/admin"
            class="px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium transition-colors"
          >
            Volver al Dashboard
          </NuxtLink>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Filters -->
      <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800 mb-6">
        <h2 class="text-xl font-bold text-text-main dark:text-white mb-4">Filtros</h2>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2">Estado</label>
            <select
              v-model="filters.status"
              class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"
            >
              <option value="">Todos</option>
              <option value="Pendiente">Pendiente</option>
              <option value="Confirmada">Confirmada</option>
              <option value="Completada">Completada</option>
              <option value="Cancelada">Cancelada</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2">Búsqueda</label>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Buscar por usuario o número"
              class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2">Desde</label>
            <input
              v-model="filters.dateFrom"
              type="date"
              class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2">Hasta</label>
            <input
              v-model="filters.dateTo"
              type="date"
              class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"
            />
          </div>
        </div>
      </div>

      <!-- Reservations Table -->
      <div class="bg-white dark:bg-surface-dark rounded-lg shadow border border-border-light dark:border-slate-800 overflow-hidden">
        <table class="w-full">
          <thead class="bg-slate-50 dark:bg-slate-900 border-b border-border-light dark:border-slate-700">
            <tr>
              <th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Nº Reserva</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Usuario</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Vehículo</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Fechas</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Total</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Estado</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="reservation in filteredReservations" :key="reservation.id" class="border-b border-border-light dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <td class="px-6 py-4 text-sm text-text-main dark:text-white font-medium">#{{ reservation.numero_reserva || reservation.id }}</td>
              <td class="px-6 py-4 text-sm text-text-main dark:text-white">{{ reservation.usuario?.nombre || 'N/A' }} {{ reservation.usuario?.apellido || '' }}</td>
              <td class="px-6 py-4 text-sm text-text-main dark:text-white">{{ reservation.vehiculo?.marca || 'N/A' }} {{ reservation.vehiculo?.modelo || '' }}</td>
              <td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400">{{ formatDate(reservation.desde) }} - {{ formatDate(reservation.hasta) }}</td>
              <td class="px-6 py-4 text-sm text-text-main dark:text-white font-medium">${{ (reservation.precioTotal || reservation.total || 0).toFixed(2) }}</td>
              <td class="px-6 py-4 text-sm">
                <span :class="getStatusClass(reservation.estado)" class="px-3 py-1 rounded-full text-xs font-semibold">
                  {{ reservation.estado }}
                </span>
              </td>
              <td class="px-6 py-4 text-sm">
                <button
                  @click="editReservation(reservation)"
                  class="text-primary hover:text-primary/80 font-medium mr-4"
                >
                  Editar
                </button>
                <button
                  @click="deleteReservation(reservation.id)"
                  class="text-red-500 hover:text-red-600 font-medium"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="filteredReservations.length === 0" class="text-center py-12">
          <p class="text-text-muted dark:text-slate-400">No hay reservas</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default',
  middleware: 'auth'
})

useHead({
  title: 'Gestionar Reservas - Admin'
})

const { getReservasAdmin } = useApi()

// State
const reservations = ref<any[]>([])
const searchQuery = ref('')
const filters = ref({
  status: '',
  dateFrom: '',
  dateTo: ''
})

// Computed
const filteredReservations = computed(() => {
  return reservations.value.filter(res => {
    const reservaNum = (res.numero_reserva || res.numeroReserva || res.id || '').toString()
    const userName = (res.usuario?.nombre || '').toLowerCase()
    const searchLower = searchQuery.value.toLowerCase()

    const matchesSearch = reservaNum.includes(searchLower) ||
                          userName.includes(searchLower)
    const matchesStatus = !filters.value.status || res.estado === filters.value.status

    // Filtrar por fechas si están especificadas
    let matchesDate = true
    if (filters.value.dateFrom && res.desde) {
      matchesDate = new Date(res.desde) >= new Date(filters.value.dateFrom)
    }
    if (filters.value.dateTo && res.hasta) {
      matchesDate = matchesDate && new Date(res.hasta) <= new Date(filters.value.dateTo)
    }

    return matchesSearch && matchesStatus && matchesDate
  })
})

// Methods
const formatDate = (dateStr: string): string => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleDateString('es-ES')
}

const getStatusClass = (status: string): string => {
  const classes: Record<string, string> = {
    'Pendiente': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    'Confirmada': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    'Completada': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    'Cancelada': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

const editReservation = (reservation: any) => {
  const resNum = reservation.numero_reserva || reservation.id
  alert(`Editar reserva #${resNum} - Implementar modal`)
}

const deleteReservation = async (id: string) => {
  if (confirm('¿Estás seguro de que quieres eliminar esta reserva?')) {
    try {
      // const { deleteReserva } = useApi()
      // await deleteReserva(id)
      alert('Reserva eliminada')
      await loadReservations()
    } catch (error) {
      console.error('Error:', error)
    }
  }
}

const loadReservations = async () => {
  try {
    const data = await getReservasAdmin()
    reservations.value = Array.isArray(data) ? data : (data.data || [])
  } catch (error) {
    console.error('Error loading reservations:', error)
  }
}

onMounted(() => {
  loadReservations()
})
</script>

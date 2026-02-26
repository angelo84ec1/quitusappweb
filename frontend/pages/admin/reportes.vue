<template>
  <div class="min-h-screen bg-background-light dark:bg-background-dark">
    <header class="sticky top-0 z-50 bg-white dark:bg-surface-dark border-b border-border-light dark:border-slate-800 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex items-center justify-between">
          <h1 class="text-3xl font-bold text-primary dark:text-brand-yellow">Reportes y Análisis</h1>
          <NuxtLink to="/admin" class="px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium transition-colors">
            Volver
          </NuxtLink>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Debug Info -->
      <div v-if="error" class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
        <p class="text-red-700 dark:text-red-400">Error: {{ error }}</p>
      </div>

      <div v-if="isLoading" class="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
        <p class="text-blue-700 dark:text-blue-400">Cargando datos... Reservas: {{ reservas.length }}, Pagos: {{ pagos.length }}</p>
      </div>

      <!-- Date Range Filter -->
      <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800 mb-6">
        <h2 class="text-lg font-bold text-text-main dark:text-white mb-4">Filtros de Período</h2>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2">Desde</label>
            <input
              v-model="dateRange.start"
              type="date"
              class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2">Hasta</label>
            <input
              v-model="dateRange.end"
              type="date"
              class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2">Agrupar por</label>
            <select
              v-model="groupBy"
              class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"
            >
              <option value="daily">Diario</option>
              <option value="weekly">Semanal</option>
              <option value="monthly">Mensual</option>
            </select>
          </div>
          <div class="flex items-end">
            <button
              @click="applyFilters"
              class="w-full rounded-lg bg-primary hover:bg-primary/90 text-white font-medium py-2 transition-colors"
            >
              Aplicar Filtros
            </button>
          </div>
        </div>
      </div>

      <!-- Key Metrics -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-text-muted dark:text-slate-400 text-sm font-medium">Ingresos Totales</p>
              <p class="text-3xl font-bold text-text-main dark:text-white mt-2">${{ totalRevenue.toFixed(2) }}</p>
              <p class="text-xs text-green-600 dark:text-green-400 mt-2" v-if="revenueGrowth > 0">↑ {{ revenueGrowth }}% vs período anterior</p>
            </div>
            <span class="material-icons text-4xl text-green-500 opacity-20">trending_up</span>
          </div>
        </div>

        <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-text-muted dark:text-slate-400 text-sm font-medium">Total de Reservas</p>
              <p class="text-3xl font-bold text-text-main dark:text-white mt-2">{{ totalReservations }}</p>
              <p class="text-xs text-blue-600 dark:text-blue-400 mt-2">{{ completedReservations }} completadas</p>
            </div>
            <span class="material-icons text-4xl text-blue-500 opacity-20">event_note</span>
          </div>
        </div>

        <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-text-muted dark:text-slate-400 text-sm font-medium">Valor Promedio de Reserva</p>
              <p class="text-3xl font-bold text-text-main dark:text-white mt-2">${{ averageReservationValue.toFixed(2) }}</p>
              <p class="text-xs text-purple-600 dark:text-purple-400 mt-2">Por transacción</p>
            </div>
            <span class="material-icons text-4xl text-purple-500 opacity-20">calculate</span>
          </div>
        </div>

        <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-text-muted dark:text-slate-400 text-sm font-medium">Tasa de Conversión</p>
              <p class="text-3xl font-bold text-text-main dark:text-white mt-2">{{ conversionRate.toFixed(1) }}%</p>
              <p class="text-xs text-orange-600 dark:text-orange-400 mt-2">Desde búsquedas</p>
            </div>
            <span class="material-icons text-4xl text-orange-500 opacity-20">bar_chart</span>
          </div>
        </div>
      </div>

      <!-- Charts Section -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <!-- Revenue Chart -->
        <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800">
          <h3 class="text-lg font-bold text-text-main dark:text-white mb-4">Ingresos por {{ groupBy === 'daily' ? 'Día' : groupBy === 'weekly' ? 'Semana' : 'Mes' }}</h3>
          <div v-if="chartData.length > 0" class="space-y-4">
            <div class="h-80 flex items-end gap-3 border-l-2 border-b-2 border-slate-300 dark:border-slate-600 p-4 bg-slate-50 dark:bg-slate-900/20 rounded">
              <div v-for="(data, idx) in chartData" :key="idx" class="flex-1 flex flex-col items-center h-full justify-end">
                <div
                  class="w-full bg-gradient-to-t from-primary to-primary/50 dark:from-brand-yellow dark:to-brand-yellow/50 rounded-t-lg transition-all duration-300 hover:opacity-80 shadow-sm relative group"
                  :style="{ height: `${Math.max((data.revenue / maxRevenue) * 280, 10)}px` }"
                >
                  <div class="absolute -top-8 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-opacity text-sm font-bold text-text-main dark:text-white bg-white dark:bg-surface-dark px-2 py-1 rounded shadow">
                    ${{ data.revenue.toFixed(2) }}
                  </div>
                </div>
                <span class="text-xs text-text-muted dark:text-slate-400 mt-3 text-center font-medium">{{ data.label }}</span>
              </div>
            </div>
          </div>
          <p v-else class="text-center text-text-muted dark:text-slate-400 py-12">No hay datos disponibles para el período seleccionado</p>
        </div>

        <!-- Reservations Status -->
        <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800">
          <h3 class="text-lg font-bold text-text-main dark:text-white mb-4">Estado de Reservas</h3>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded bg-green-500"></div>
                <span class="text-text-main dark:text-white">Completadas</span>
              </div>
              <div class="flex items-center gap-4">
                <span class="text-2xl font-bold text-text-main dark:text-white">{{ completedReservations }}</span>
                <span class="text-sm text-text-muted dark:text-slate-400">{{ (completedReservations / Math.max(totalReservations, 1) * 100).toFixed(1) }}%</span>
              </div>
            </div>
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded bg-yellow-500"></div>
                <span class="text-text-main dark:text-white">Pendientes</span>
              </div>
              <div class="flex items-center gap-4">
                <span class="text-2xl font-bold text-text-main dark:text-white">{{ pendingReservations }}</span>
                <span class="text-sm text-text-muted dark:text-slate-400">{{ (pendingReservations / Math.max(totalReservations, 1) * 100).toFixed(1) }}%</span>
              </div>
            </div>
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded bg-red-500"></div>
                <span class="text-text-main dark:text-white">Canceladas</span>
              </div>
              <div class="flex items-center gap-4">
                <span class="text-2xl font-bold text-text-main dark:text-white">{{ cancelledReservations }}</span>
                <span class="text-sm text-text-muted dark:text-slate-400">{{ (cancelledReservations / Math.max(totalReservations, 1) * 100).toFixed(1) }}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Payment Methods -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800">
          <h3 class="text-lg font-bold text-text-main dark:text-white mb-6">Métodos de Pago Utilizados</h3>
          <div v-if="totalPayments > 0" class="space-y-5">
            <div v-for="(count, method) in paymentMethods" :key="method" class="flex flex-col gap-2">
              <div class="flex items-center justify-between">
                <span class="text-text-main dark:text-white font-medium">{{ method }}</span>
                <div class="flex items-center gap-2">
                  <span class="text-lg font-bold text-primary dark:text-brand-yellow">{{ count }}</span>
                  <span class="text-sm text-text-muted dark:text-slate-400">({{ ((count / totalPayments) * 100).toFixed(1) }}%)</span>
                </div>
              </div>
              <div class="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden shadow-sm">
                <div
                  class="h-full bg-gradient-to-r from-primary to-primary/60 dark:from-brand-yellow dark:to-brand-yellow/60 rounded-full transition-all duration-500 shadow-md"
                  :style="{ width: `${(count / totalPayments * 100) || 0}%` }"
                ></div>
              </div>
            </div>
          </div>
          <div v-else class="text-center text-text-muted dark:text-slate-400 py-8">
            No hay datos de pagos disponibles
          </div>
        </div>

        <!-- Top Vehicles -->
        <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800">
          <h3 class="text-lg font-bold text-text-main dark:text-white mb-4">Vehículos Más Rentados</h3>
          <div class="space-y-3">
            <div v-for="(vehicle, idx) in topVehicles.slice(0, 5)" :key="idx" class="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
              <div>
                <p class="font-medium text-text-main dark:text-white">{{ vehicle.name }}</p>
                <p class="text-xs text-text-muted dark:text-slate-400">{{ vehicle.categoria }}</p>
              </div>
              <span class="text-lg font-bold text-primary">{{ vehicle.rentals }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Detailed Tables -->
      <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800 mb-8">
        <h3 class="text-lg font-bold text-text-main dark:text-white mb-4">Resumen de Reservas del Período</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead class="bg-slate-50 dark:bg-slate-900 border-b border-border-light dark:border-slate-700">
              <tr>
                <th class="px-6 py-3 text-left font-semibold text-text-main dark:text-white">ID Reserva</th>
                <th class="px-6 py-3 text-left font-semibold text-text-main dark:text-white">Usuario</th>
                <th class="px-6 py-3 text-left font-semibold text-text-main dark:text-white">Vehículo</th>
                <th class="px-6 py-3 text-left font-semibold text-text-main dark:text-white">Monto</th>
                <th class="px-6 py-3 text-left font-semibold text-text-main dark:text-white">Estado</th>
                <th class="px-6 py-3 text-left font-semibold text-text-main dark:text-white">Fecha</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="reserva in filteredReservations.slice(0, 10)" :key="reserva.id" class="border-b border-border-light dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800">
                <td class="px-6 py-4 text-text-main dark:text-white font-medium">#{{ reserva.id }}</td>
                <td class="px-6 py-4 text-text-main dark:text-white">{{ reserva.usuario?.nombre }} {{ reserva.usuario?.apellido }}</td>
                <td class="px-6 py-4 text-text-main dark:text-white">{{ reserva.vehiculo?.marca }} {{ reserva.vehiculo?.modelo }}</td>
                <td class="px-6 py-4 text-text-main dark:text-white font-medium">${{ reserva.precioTotal?.toFixed(2) || '0.00' }}</td>
                <td class="px-6 py-4">
                  <span :class="getStatusBadgeClass(reserva.estado)" class="px-3 py-1 rounded-full text-xs font-semibold">
                    {{ reserva.estado }}
                  </span>
                </td>
                <td class="px-6 py-4 text-text-muted dark:text-slate-400">{{ formatDate(reserva.fecha_reserva) }}</td>
              </tr>
            </tbody>
          </table>
          <div v-if="filteredReservations.length === 0" class="text-center py-12">
            <p class="text-text-muted dark:text-slate-400">No hay reservas en el período seleccionado</p>
          </div>
        </div>
      </div>

      <!-- Export Options -->
      <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800">
        <h3 class="text-lg font-bold text-text-main dark:text-white mb-4">Exportar Datos</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            @click="exportToCSV"
            class="flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border-light dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-text-main dark:text-white font-medium"
          >
            <span class="material-icons text-sm">download</span>
            Exportar a CSV
          </button>
          <button
            @click="exportToPDF"
            class="flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border-light dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-text-main dark:text-white font-medium"
          >
            <span class="material-icons text-sm">picture_as_pdf</span>
            Exportar a PDF
          </button>
          <button
            @click="printReport"
            class="flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border-light dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-text-main dark:text-white font-medium"
          >
            <span class="material-icons text-sm">print</span>
            Imprimir
          </button>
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
  title: 'Reportes y Análisis - Admin'
})

const { getReservasAdmin, getPagosAdmin } = useApi()

// State
// Initialize date range from 1 year ago to today
const oneYearAgo = new Date()
oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1)

const dateRange = ref({
  start: oneYearAgo.toISOString().split('T')[0],
  end: new Date().toISOString().split('T')[0]
})

console.log('[REPORTES] Initial date range:', dateRange.value)
const groupBy = ref('daily')

// Using refs with initial empty arrays
const reservas = ref<any[]>([])
const pagos = ref<any[]>([])
const chartData = ref<any[]>([])
const isLoading = ref(true)
const error = ref('')

// Computed metrics
const totalRevenue = computed(() => {
  return filteredReservations.value.reduce((sum, r) => sum + (r.precioTotal || 0), 0)
})

const totalReservations = computed(() => filteredReservations.value.length)

const completedReservations = computed(() => {
  return filteredReservations.value.filter(r => r.estado === 'Completada').length
})

const pendingReservations = computed(() => {
  return filteredReservations.value.filter(r => r.estado === 'Pendiente').length
})

const cancelledReservations = computed(() => {
  return filteredReservations.value.filter(r => r.estado === 'Cancelada').length
})

const averageReservationValue = computed(() => {
  if (totalReservations.value === 0) return 0
  return totalRevenue.value / totalReservations.value
})

const conversionRate = computed(() => {
  // Placeholder calculation - in real app would track search vs conversion
  return totalReservations.value > 0 ? 18.5 : 0
})

const maxRevenue = computed(() => {
  if (chartData.value.length === 0) return 1
  return Math.max(...chartData.value.map(d => d.revenue || 0), 1)
})

const paymentMethods = computed(() => {
  const methods: Record<string, number> = {}
  filteredPayments.value.forEach(p => {
    const method = p.metodo_pago || 'Otro'
    methods[method] = (methods[method] || 0) + 1
  })
  return methods
})

const totalPayments = computed(() => {
  return Object.values(paymentMethods.value).reduce((sum: number, count: number) => sum + count, 0)
})

const topVehicles = computed(() => {
  const vehicles: Record<string, any> = {}
  filteredReservations.value.forEach(r => {
    if (r.vehiculo) {
      const key = r.vehiculo.id
      if (!vehicles[key]) {
        vehicles[key] = {
          name: `${r.vehiculo.marca} ${r.vehiculo.modelo}`,
          categoria: r.vehiculo.categoria,
          rentals: 0
        }
      }
      vehicles[key].rentals++
    }
  })
  return Object.values(vehicles).sort((a: any, b: any) => b.rentals - a.rentals)
})

const filteredReservations = computed(() => {
  return reservas.value.filter(r => {
    const rDate = new Date(r.fecha_reserva)
    return rDate >= new Date(dateRange.value.start) && rDate <= new Date(dateRange.value.end)
  })
})

const filteredPayments = computed(() => {
  return pagos.value.filter(p => {
    const pDate = new Date(p.fecha_pago)
    return pDate >= new Date(dateRange.value.start) && pDate <= new Date(dateRange.value.end)
  })
})

// Methods
const formatDate = (date: string) => {
  if (!date) return '-'
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
}

const getStatusBadgeClass = (status: string) => {
  const baseClass = 'px-3 py-1 rounded-full text-xs font-semibold'
  switch (status) {
    case 'Completada':
      return `${baseClass} bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200`
    case 'Pendiente':
      return `${baseClass} bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200`
    case 'Cancelada':
      return `${baseClass} bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200`
    default:
      return `${baseClass} bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200`
  }
}

const applyFilters = () => {
  console.log('[REPORTES] Applying filters...')
  generateChartData()
}

const generateChartData = () => {
  console.log('[REPORTES] Generating chart data...')
  console.log('[REPORTES] Filtered reservations count:', filteredReservations.value.length)
  console.log('[REPORTES] Group by:', groupBy.value)

  const data: Record<string, number> = {}
  const labels: Record<string, string> = {}

  filteredReservations.value.forEach(r => {
    const date = new Date(r.fecha_reserva)
    let key: string

    if (groupBy.value === 'daily') {
      key = date.toISOString().split('T')[0]
      labels[key] = key.split('-').reverse().join('/')
    } else if (groupBy.value === 'weekly') {
      const startOfWeek = new Date(date)
      startOfWeek.setDate(date.getDate() - date.getDay())
      key = startOfWeek.toISOString().split('T')[0]
      labels[key] = `Sem ${Math.ceil(date.getDate() / 7)}`
    } else {
      key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
      labels[key] = new Date(date.getFullYear(), date.getMonth()).toLocaleDateString('es-ES', { month: 'short', year: '2-digit' })
    }

    if (!data[key]) data[key] = 0
    data[key] += r.precioTotal || 0
  })

  chartData.value = Object.keys(data)
    .sort()
    .map(key => ({
      label: labels[key],
      revenue: data[key]
    }))

  console.log('[REPORTES] Chart data generated:', chartData.value.length, 'items')
  console.log('[REPORTES] Chart data:', chartData.value)
}

const exportToCSV = () => {
  const headers = ['ID', 'Usuario', 'Vehículo', 'Monto', 'Estado', 'Fecha']
  const rows = filteredReservations.value.map(r => [
    r.id,
    `${r.usuario?.nombre} ${r.usuario?.apellido}`,
    `${r.vehiculo?.marca} ${r.vehiculo?.modelo}`,
    r.precioTotal?.toFixed(2) || '0',
    r.estado,
    formatDate(r.fecha_reserva)
  ])

  let csv = headers.join(',') + '\n'
  rows.forEach(row => {
    csv += row.map(cell => `"${cell}"`).join(',') + '\n'
  })

  const blob = new Blob([csv], { type: 'text/csv' })
  const url = window.URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `reportes_${new Date().toISOString().split('T')[0]}.csv`
  a.click()
}

const exportToPDF = () => {
  alert('La exportación a PDF requiere una librería adicional. Por favor, usa CSV para descargar los datos.')
}

const printReport = () => {
  window.print()
}

const revenueGrowth = ref(12.5)

// Load data function
const loadData = async () => {
  isLoading.value = true
  error.value = ''

  try {
    console.log('[REPORTES] ===== LOADING DATA =====')
    console.log('[REPORTES] Calling getReservasAdmin()')
    const reservasData = await getReservasAdmin()
    console.log('[REPORTES] Reservas response:', reservasData)

    console.log('[REPORTES] Calling getPagosAdmin()')
    const pagosData = await getPagosAdmin()
    console.log('[REPORTES] Pagos response:', pagosData)

    // Handle both API response formats (array or object with data property)
    const reservasArray = Array.isArray(reservasData) ? reservasData : (reservasData?.data || [])
    const pagosArray = Array.isArray(pagosData) ? pagosData : (pagosData?.data || [])

    console.log('[REPORTES] Reservas array:', reservasArray.length, 'items')
    console.log('[REPORTES] Pagos array:', pagosArray.length, 'items')

    if (reservasArray.length === 0) {
      console.warn('[REPORTES] No reservas found!')
    }

    // Map Strapi fields to expected format
    console.log('[REPORTES] Mapping reservas...')
    reservas.value = reservasArray.map((r: any) => {
      const mapped = {
        ...r,
        precioTotal: r.total || 0,
        // Use 'desde' (pickup date) as the reservation date for filtering
        fecha_reserva: r.desde || r.createdAt,
        estado: r.estado === 'Confirmada' ? 'Completada' : r.estado
      }
      console.log('[REPORTES] Mapped reservation:', {
        id: r.id,
        total: r.total,
        precioTotal: mapped.precioTotal,
        desde: r.desde,
        fecha_reserva: mapped.fecha_reserva
      })
      return mapped
    })

    pagos.value = pagosArray.map((p: any) => ({
      ...p,
      fecha_pago: p.createdAt || p.fecha_pago
    }))

    console.log('[REPORTES] ===== DATA LOADED =====')
    console.log('[REPORTES] Final reservas:', reservas.value.length)
    console.log('[REPORTES] Final pagos:', pagos.value.length)
    console.log('[REPORTES] Date range:', dateRange.value)
    console.log('[REPORTES] Filtered reservations:', filteredReservations.value.length)
    console.log('[REPORTES] Total revenue (computed):', totalRevenue.value)

    if (filteredReservations.value.length > 0) {
      console.log('[REPORTES] First filtered reservation:', filteredReservations.value[0])
    }

    generateChartData()
    isLoading.value = false
  } catch (err) {
    console.error('[REPORTES] Error:', err)
    error.value = String(err)
    isLoading.value = false
  }
}

// Load data on mount
onMounted(() => {
  console.log('[REPORTES] Component mounted')
  loadData()
})
</script>

<style scoped>
@media print {
  .no-print {
    display: none;
  }
}
</style>

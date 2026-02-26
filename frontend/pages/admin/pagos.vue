<template>
  <div class="min-h-screen bg-background-light dark:bg-background-dark">
    <header class="sticky top-0 z-50 bg-white dark:bg-surface-dark border-b border-border-light dark:border-slate-800 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex items-center justify-between">
          <h1 class="text-3xl font-bold text-primary dark:text-brand-yellow">Gestionar Pagos</h1>
          <NuxtLink to="/admin" class="px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium transition-colors">
            Volver
          </NuxtLink>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Filters -->
      <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800 mb-6">
        <h2 class="text-xl font-bold text-text-main dark:text-white mb-4">Filtros</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2">Estado</label>
            <select
              v-model="filters.status"
              class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"
            >
              <option value="">Todos</option>
              <option value="Pendiente">Pendiente</option>
              <option value="Confirmado">Confirmado</option>
              <option value="Fallido">Fallido</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2">Búsqueda</label>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Número de pago..."
              class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2">Método</label>
            <select
              v-model="filters.method"
              class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"
            >
              <option value="">Todos</option>
              <option value="credit_card">Tarjeta Crédito</option>
              <option value="paypal">PayPal</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Payments Table -->
      <div class="bg-white dark:bg-surface-dark rounded-lg shadow border border-border-light dark:border-slate-800 overflow-hidden">
        <table class="w-full">
          <thead class="bg-slate-50 dark:bg-slate-900 border-b border-border-light dark:border-slate-700">
            <tr>
              <th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Nº Pago</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Usuario</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Monto</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Método</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Estado</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Fecha</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="pago in filteredPayments" :key="pago.id" class="border-b border-border-light dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <td class="px-6 py-4 text-sm text-text-main dark:text-white font-medium">{{ pago.numero_pago }}</td>
              <td class="px-6 py-4 text-sm text-text-main dark:text-white">{{ pago.usuario?.nombre }} {{ pago.usuario?.apellido }}</td>
              <td class="px-6 py-4 text-sm text-text-main dark:text-white font-medium">${{ pago.monto.toFixed(2) }}</td>
              <td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400">
                <span v-if="pago.metodo_pago === 'credit_card'">Tarjeta Crédito</span>
                <span v-else-if="pago.metodo_pago === 'paypal'">PayPal</span>
                <span v-else>{{ pago.metodo_pago }}</span>
              </td>
              <td class="px-6 py-4 text-sm">
                <span :class="getStatusClass(pago.estado)" class="px-3 py-1 rounded-full text-xs font-semibold">
                  {{ pago.estado }}
                </span>
              </td>
              <td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400">{{ formatDate(pago.fecha_pago) }}</td>
              <td class="px-6 py-4 text-sm">
                <button class="text-primary hover:text-primary/80 font-medium">Ver</button>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="filteredPayments.length === 0" class="text-center py-12">
          <p class="text-text-muted dark:text-slate-400">No hay pagos</p>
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
  title: 'Gestionar Pagos - Admin'
})

const { getPagosAdmin } = useApi()
const pagos = ref<any[]>([])
const searchQuery = ref('')
const filters = ref({
  status: '',
  method: ''
})

const filteredPayments = computed(() => {
  return pagos.value.filter(pago => {
    const matchesSearch = pago.numero_pago.includes(searchQuery.value)
    const matchesStatus = !filters.value.status || pago.estado === filters.value.status
    const matchesMethod = !filters.value.method || pago.metodo_pago === filters.value.method
    return matchesSearch && matchesStatus && matchesMethod
  })
})

const formatDate = (dateStr: string): string => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleDateString('es-ES')
}

const getStatusClass = (status: string): string => {
  const classes: Record<string, string> = {
    'Pendiente': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    'Confirmado': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    'Fallido': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

const loadPagos = async () => {
  try {
    const data = await getPagosAdmin()
    pagos.value = Array.isArray(data) ? data : (data.data || [])
  } catch (error) {
    console.error('Error:', error)
  }
}

onMounted(() => {
  loadPagos()
})
</script>

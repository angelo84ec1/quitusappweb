<template>
  <div class="min-h-screen bg-background-light dark:bg-background-dark flex flex-col">
    <!-- Header -->
    <header class="sticky top-0 z-50 bg-white dark:bg-surface-dark border-b border-border-light dark:border-slate-800 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex items-center justify-between">
          <h1 class="text-3xl font-bold text-primary dark:text-brand-yellow">Gestión de Contactos</h1>
          <button
            @click="logout"
            class="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition-colors"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    </header>

    <!-- Navigation -->
    <nav class="bg-white dark:bg-surface-dark border-b border-border-light dark:border-slate-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex gap-8">
          <NuxtLink
            to="/admin"
            class="px-4 py-4 border-b-2 font-medium transition-colors"
            :class="$route.path === '/admin' ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text-main'"
          >
            <span class="material-icons inline mr-2 text-sm">dashboard</span>
            Dashboard
          </NuxtLink>
          <NuxtLink
            to="/admin/contactos"
            class="px-4 py-4 border-b-2 font-medium transition-colors border-primary text-primary"
          >
            <span class="material-icons inline mr-2 text-sm">mail</span>
            Contactos
          </NuxtLink>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="flex-1 overflow-y-auto">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Loading State -->
        <div v-if="loading" class="text-center py-12">
          <div class="inline-block">
            <svg class="w-12 h-12 animate-spin text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </div>
          <p class="mt-4 text-text-muted dark:text-slate-400">Cargando datos...</p>
        </div>

        <!-- Error State -->
        <div v-else-if="error" class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 text-red-700 dark:text-red-200">
          {{ error }}
        </div>

        <!-- Content -->
        <template v-else>
          <!-- Dashboard Section -->
          <div class="mb-12">
            <h2 class="text-2xl font-bold text-text-main dark:text-white mb-6">Dashboard de Leads</h2>

            <!-- Filters -->
            <div class="bg-white dark:bg-surface-dark rounded-lg shadow-sm border border-border-light dark:border-slate-800 p-6 mb-6">
              <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <!-- Filter by Period -->
                <div class="flex flex-col gap-2">
                  <label class="text-sm font-medium text-text-main dark:text-slate-300">Período</label>
                  <select
                    v-model="filterPeriod"
                    class="rounded-lg border border-border-light dark:border-slate-700 bg-white dark:bg-background-dark px-3 py-2 text-text-main dark:text-white focus:border-primary focus:ring-primary"
                  >
                    <option value="day">Día</option>
                    <option value="week">Semana</option>
                    <option value="month">Mes</option>
                    <option value="year">Año</option>
                  </select>
                </div>

                <!-- Filter by Lead Type -->
                <div class="flex flex-col gap-2">
                  <label class="text-sm font-medium text-text-main dark:text-slate-300">Tipo de Lead</label>
                  <select
                    v-model="filterLeadType"
                    class="rounded-lg border border-border-light dark:border-slate-700 bg-white dark:bg-background-dark px-3 py-2 text-text-main dark:text-white focus:border-primary focus:ring-primary"
                  >
                    <option value="">Todos</option>
                    <option value="whatsapp">WhatsApp</option>
                    <option value="formulario">Formulario</option>
                  </select>
                </div>

                <!-- Date Picker -->
                <div class="flex flex-col gap-2">
                  <label class="text-sm font-medium text-text-main dark:text-slate-300">Desde</label>
                  <input
                    v-model="filterFromDate"
                    type="date"
                    class="rounded-lg border border-border-light dark:border-slate-700 bg-white dark:bg-background-dark px-3 py-2 text-text-main dark:text-white focus:border-primary focus:ring-primary"
                  />
                </div>

                <div class="flex flex-col gap-2">
                  <label class="text-sm font-medium text-text-main dark:text-slate-300">Hasta</label>
                  <input
                    v-model="filterToDate"
                    type="date"
                    class="rounded-lg border border-border-light dark:border-slate-700 bg-white dark:bg-background-dark px-3 py-2 text-text-main dark:text-white focus:border-primary focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            <!-- Metrics Cards -->
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div class="bg-white dark:bg-surface-dark rounded-lg shadow-sm border border-border-light dark:border-slate-800 p-6">
                <div class="flex items-center justify-between">
                  <div>
                    <p class="text-text-muted dark:text-slate-400 text-sm font-medium">Total Leads</p>
                    <p class="text-3xl font-bold text-text-main dark:text-white mt-2">{{ dashboardMetrics.totalLeads }}</p>
                  </div>
                  <span class="material-icons text-4xl text-primary opacity-20">mail</span>
                </div>
              </div>

              <div class="bg-white dark:bg-surface-dark rounded-lg shadow-sm border border-border-light dark:border-slate-800 p-6">
                <div class="flex items-center justify-between">
                  <div>
                    <p class="text-text-muted dark:text-slate-400 text-sm font-medium">Leads WhatsApp</p>
                    <p class="text-3xl font-bold text-text-main dark:text-white mt-2">{{ dashboardMetrics.whatsappLeads }}</p>
                  </div>
                  <span class="material-icons text-4xl text-green-500 opacity-20">chat</span>
                </div>
              </div>

              <div class="bg-white dark:bg-surface-dark rounded-lg shadow-sm border border-border-light dark:border-slate-800 p-6">
                <div class="flex items-center justify-between">
                  <div>
                    <p class="text-text-muted dark:text-slate-400 text-sm font-medium">Leads Formulario</p>
                    <p class="text-3xl font-bold text-text-main dark:text-white mt-2">{{ dashboardMetrics.formularioLeads }}</p>
                  </div>
                  <span class="material-icons text-4xl text-blue-500 opacity-20">form</span>
                </div>
              </div>

              <div class="bg-white dark:bg-surface-dark rounded-lg shadow-sm border border-border-light dark:border-slate-800 p-6">
                <div class="flex items-center justify-between">
                  <div>
                    <p class="text-text-muted dark:text-slate-400 text-sm font-medium">Porcentaje</p>
                    <p class="text-3xl font-bold text-text-main dark:text-white mt-2">{{ percentageConversion }}%</p>
                  </div>
                  <span class="material-icons text-4xl text-orange-500 opacity-20">trending_up</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Tabs Section -->
          <div class="bg-white dark:bg-surface-dark rounded-lg shadow-sm border border-border-light dark:border-slate-800 overflow-hidden">
            <!-- Tab Headers -->
            <div class="flex border-b border-border-light dark:border-slate-700">
              <button
                @click="activeTab = 'formulario'"
                :class="[
                  'flex-1 px-6 py-4 font-medium transition-colors border-b-2',
                  activeTab === 'formulario'
                    ? 'border-primary text-primary dark:text-brand-yellow'
                    : 'border-transparent text-text-muted hover:text-text-main'
                ]"
              >
                <span class="material-icons inline mr-2 text-sm">form</span>
                Formulario
              </button>
              <button
                @click="activeTab = 'whatsapp'"
                :class="[
                  'flex-1 px-6 py-4 font-medium transition-colors border-b-2',
                  activeTab === 'whatsapp'
                    ? 'border-primary text-primary dark:text-brand-yellow'
                    : 'border-transparent text-text-muted hover:text-text-main'
                ]"
              >
                <span class="material-icons inline mr-2 text-sm">chat</span>
                WhatsApp
              </button>
            </div>

            <!-- Tab Content -->
            <div class="overflow-x-auto">
              <!-- Formulario Tab -->
              <div v-if="activeTab === 'formulario'" class="p-6">
                <div v-if="filteredFormularioLeads.length === 0" class="text-center py-12">
                  <p class="text-text-muted dark:text-slate-400">No hay leads de formulario en este período</p>
                </div>
                <table v-else class="w-full text-left border-collapse">
                  <thead class="bg-slate-50 dark:bg-slate-800 border-b border-border-light dark:border-slate-700">
                    <tr>
                      <th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Fecha</th>
                      <th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Nombre</th>
                      <th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Email</th>
                      <th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Teléfono</th>
                      <th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Asunto</th>
                      <th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Mensaje</th>
                      <th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Origen</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-border-light dark:divide-slate-700">
                    <tr v-for="lead in filteredFormularioLeads" :key="lead.id" class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td class="px-6 py-4 text-sm text-text-main dark:text-white">{{ formatDate(lead.createdAt) }}</td>
                      <td class="px-6 py-4 text-sm text-text-main dark:text-white font-medium">{{ lead.nombre }}</td>
                      <td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400">{{ lead.email }}</td>
                      <td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400">{{ lead.telefono || '-' }}</td>
                      <td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400">{{ lead.asunto }}</td>
                      <td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400 max-w-md truncate">{{ lead.mensaje }}</td>
                      <td class="px-6 py-4 text-sm">
                        <span class="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-semibold">
                          <span class="material-icons text-sm">form</span>
                          Formulario
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <!-- WhatsApp Tab -->
              <div v-if="activeTab === 'whatsapp'" class="p-6">
                <div v-if="filteredWhatsappLeads.length === 0" class="text-center py-12">
                  <p class="text-text-muted dark:text-slate-400">No hay leads de WhatsApp en este período</p>
                </div>
                <table v-else class="w-full text-left border-collapse">
                  <thead class="bg-slate-50 dark:bg-slate-800 border-b border-border-light dark:border-slate-700">
                    <tr>
                      <th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Fecha</th>
                      <th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Nombre</th>
                      <th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Email</th>
                      <th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Teléfono</th>
                      <th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Asunto</th>
                      <th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Mensaje</th>
                      <th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Origen</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-border-light dark:divide-slate-700">
                    <tr v-for="lead in filteredWhatsappLeads" :key="lead.id" class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td class="px-6 py-4 text-sm text-text-main dark:text-white">{{ formatDate(lead.createdAt) }}</td>
                      <td class="px-6 py-4 text-sm text-text-main dark:text-white font-medium">{{ lead.nombre }}</td>
                      <td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400">{{ lead.email || '-' }}</td>
                      <td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400">{{ lead.telefono || '-' }}</td>
                      <td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400">{{ lead.asunto || '-' }}</td>
                      <td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400 max-w-md truncate">{{ lead.mensaje }}</td>
                      <td class="px-6 py-4 text-sm">
                        <span class="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs font-semibold">
                          <span class="material-icons text-sm">whatsapp</span>
                          WhatsApp
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </template>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default'
})

// API y composables
const { getContactos } = useApi()
const route = useRoute()

// State
const activeTab = ref('formulario')
const filterPeriod = ref('day')
const filterLeadType = ref('')
const filterFromDate = ref('')
const filterToDate = ref('')
const loading = ref(false)
const error = ref('')
const allLeads = ref<any[]>([])

// Cargar datos al montar el componente
onMounted(() => {
  loadContactos()
})

// Métodos
const loadContactos = async () => {
  loading.value = true
  error.value = ''

  try {
    const response = await getContactos()
    console.log('Response from getContactos:', response)

    // Manejar respuesta de Strapi
    const data = response.data || response

    if (Array.isArray(data)) {
      allLeads.value = data
    } else if (data && typeof data === 'object') {
      allLeads.value = data
    } else {
      allLeads.value = []
    }

    console.log('Loaded leads:', allLeads.value)
  } catch (err: any) {
    console.error('Error loading contactos:', err)
    error.value = err.message || 'Error al cargar los contactos'
  } finally {
    loading.value = false
  }
}

// Computed properties
const filteredFormularioLeads = computed(() => {
  return allLeads.value.filter(lead => {
    // Filtrar por tipo de lead: whatsapp: false = formulario
    if (lead.whatsapp !== false) return false

    // Filtrar por fechas
    const leadDate = new Date(lead.createdAt)
    const leadDateOnly = new Date(leadDate.getFullYear(), leadDate.getMonth(), leadDate.getDate())

    if (filterFromDate.value) {
      const fromDate = new Date(filterFromDate.value)
      if (leadDateOnly < fromDate) return false
    }

    if (filterToDate.value) {
      const toDate = new Date(filterToDate.value)
      // Sumar 1 día para incluir todo el día seleccionado
      toDate.setDate(toDate.getDate() + 1)
      if (leadDateOnly >= toDate) return false
    }

    return true
  })
})

const filteredWhatsappLeads = computed(() => {
  return allLeads.value.filter(lead => {
    // Filtrar por tipo de lead: whatsapp: true = whatsapp
    if (lead.whatsapp !== true) return false

    // Filtrar por fechas
    const leadDate = new Date(lead.createdAt)
    const leadDateOnly = new Date(leadDate.getFullYear(), leadDate.getMonth(), leadDate.getDate())

    if (filterFromDate.value) {
      const fromDate = new Date(filterFromDate.value)
      if (leadDateOnly < fromDate) return false
    }

    if (filterToDate.value) {
      const toDate = new Date(filterToDate.value)
      // Sumar 1 día para incluir todo el día seleccionado
      toDate.setDate(toDate.getDate() + 1)
      if (leadDateOnly >= toDate) return false
    }

    return true
  })
})

const dashboardMetrics = computed(() => {
  const filtered = allLeads.value.filter(lead => {
    // Filtrar por fechas
    const leadDate = new Date(lead.createdAt)
    const leadDateOnly = new Date(leadDate.getFullYear(), leadDate.getMonth(), leadDate.getDate())

    if (filterFromDate.value) {
      const fromDate = new Date(filterFromDate.value)
      if (leadDateOnly < fromDate) return false
    }

    if (filterToDate.value) {
      const toDate = new Date(filterToDate.value)
      // Sumar 1 día para incluir todo el día seleccionado
      toDate.setDate(toDate.getDate() + 1)
      if (leadDateOnly >= toDate) return false
    }

    return true
  })

  return {
    totalLeads: filtered.length,
    formularioLeads: filtered.filter(l => l.whatsapp === false).length,
    whatsappLeads: filtered.filter(l => l.whatsapp === true).length
  }
})

const percentageConversion = computed(() => {
  const total = dashboardMetrics.value.totalLeads
  if (total === 0) return 0
  return Math.round((dashboardMetrics.value.whatsappLeads / total) * 100)
})

const formatDate = (dateString: string): string => {
  if (!dateString) return '-'
  return new Date(dateString).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const logout = () => {
  navigateTo('/login')
}
</script>

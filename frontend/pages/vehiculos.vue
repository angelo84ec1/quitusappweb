<template>
  <div class="bg-background-light dark:bg-background-dark min-h-screen flex flex-col">
    <!-- Header -->
    <header class="sticky top-0 z-50 bg-white dark:bg-surface-dark border-b border-border-light dark:border-slate-800 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center gap-4">
          
          </div>
       
          <div class="md:hidden">
            <button class="p-2 text-text-main dark:text-slate-200">
              <span class="material-icons">menu</span>
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Search Info Bar -->
    <div class="sticky top-16 z-40 bg-white/95 dark:bg-surface-dark/95 backdrop-blur-sm border-b border-border-light dark:border-slate-800 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex flex-col sm:flex-row gap-2 sm:gap-6 text-sm">
            <div class="flex items-center gap-2">
              <span class="material-icons text-primary text-[20px]">location_on</span>
              <div>
                <span class="text-text-muted text-xs block font-medium">{{ t('label.pickup_dropoff') }}</span>
                <span class="font-bold text-text-main dark:text-white">{{ searchParams?.pickupLocation || translateDynamic('No seleccionado', 'label') }}</span>
              </div>
            </div>
            <div class="hidden sm:block w-px h-8 bg-border-light dark:bg-slate-700"></div>
            <div class="flex items-center gap-2">
              <span class="material-icons text-primary text-[20px]">calendar_month</span>
              <div>
                <span class="text-text-muted text-xs block font-medium">{{ t('label.dates') }}</span>
                <span class="font-bold text-text-main dark:text-white">
                  {{ formatDate(searchParams?.pickupDate || '') }} {{ searchParams?.pickupTime || '--:--' }} - {{ formatDate(searchParams?.dropoffDate || '') }} {{ searchParams?.dropoffTime || '--:--' }} ({{ daysCount }} {{ t('label.days') }})
                </span>
              </div>
            </div>
          </div>
          <NuxtLink to="/" class="text-primary text-sm font-bold hover:underline flex items-center gap-1 self-end sm:self-auto">
            {{ t('label.edit_search') }} <span class="material-icons text-[16px]">edit</span>
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <main class="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex gap-8">
      <!-- Filters Sidebar -->
      <aside class="hidden lg:block w-64 shrink-0 space-y-8">
        <div class="flex items-center justify-between pb-4 border-b border-border-light dark:border-slate-700">
          <h3 class="font-bold text-text-main dark:text-white">{{ t('label.filters') }}</h3>
          <button @click="resetFilters" class="text-xs text-text-muted hover:text-primary">{{ t('label.reset_all') }}</button>
        </div>

        <!-- Price Range Filter -->
        <div class="space-y-4">
          <h4 class="font-bold text-sm text-text-main dark:text-white">{{ t('label.price_range') }}</h4>
          <div class="relative pt-6 pb-2">
            <div class="h-1 w-full bg-border-light dark:bg-slate-700 rounded-full">
              <div class="absolute h-1 bg-primary rounded-full" :style="{ left: '10%', right: '30%' }"></div>
            </div>
          </div>
          <div class="text-xs text-text-muted">$30 - $150</div>
        </div>

        <!-- Vehicle Type Filter -->
        <div class="space-y-3">
          <h4 class="font-bold text-sm text-text-main dark:text-white">{{ t('label.vehicle_type') }}</h4>
          <div class="space-y-2">
            <label v-for="cat in categories" :key="cat" class="flex items-center gap-3 cursor-pointer group">
              <input
                v-model="filters.categories"
                :value="cat"
                type="checkbox"
                class="rounded border-border-light text-primary focus:ring-primary h-5 w-5"
              />
              <span class="text-sm text-text-main dark:text-slate-200 group-hover:text-primary transition-colors">{{ translateDynamic(cat, 'category') }}</span>
            </label>
          </div>
        </div>

        <!-- Transmission Filter -->
        <div class="space-y-3 pt-4 border-t border-border-light dark:border-slate-700">
          <h4 class="font-bold text-sm text-text-main dark:text-white">{{ t('label.transmission') }}</h4>
          <div class="space-y-2">
            <label class="flex items-center gap-3 cursor-pointer group">
              <input
                v-model="filters.transmissions"
                value="Automática"
                type="checkbox"
                class="rounded border-border-light text-primary focus:ring-primary h-5 w-5"
              />
              <span class="text-sm text-text-main dark:text-slate-200 group-hover:text-primary transition-colors">{{ translateDynamic('Automática', 'transmission') }}</span>
            </label>
            <label class="flex items-center gap-3 cursor-pointer group">
              <input
                v-model="filters.transmissions"
                value="Manual"
                type="checkbox"
                class="rounded border-border-light text-primary focus:ring-primary h-5 w-5"
              />
              <span class="text-sm text-text-main dark:text-slate-200 group-hover:text-primary transition-colors">{{ translateDynamic('Manual', 'transmission') }}</span>
            </label>
          </div>
        </div>

        <!-- Features Filter -->
        <div class="space-y-3 pt-4 border-t border-border-light dark:border-slate-700">
          <h4 class="font-bold text-sm text-text-main dark:text-white">{{ t('label.features') }}</h4>
          <div class="space-y-2">
            <label class="flex items-center gap-3 cursor-pointer group">
              <input
                v-model="filters.features"
                value="Aire Acondicionado"
                type="checkbox"
                class="rounded border-border-light text-primary focus:ring-primary h-5 w-5"
              />
              <span class="text-sm text-text-main dark:text-slate-200 group-hover:text-primary transition-colors">{{ translateDynamic('Aire Acondicionado', 'feature') }}</span>
            </label>
          </div>
        </div>
      </aside>

      <!-- Vehicle List -->
      <div class="flex-1 flex flex-col">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 class="text-2xl font-bold text-text-main dark:text-white">{{ t('label.available_vehicles') }} ({{ filteredVehicles.length }} {{ t('label.found') }})</h1>
            <p class="text-sm text-text-muted dark:text-slate-400">{{ t('label.price_includes') }}</p>
          </div>
          <div class="flex items-center gap-2">
            <label class="text-sm font-medium text-text-main dark:text-slate-200 whitespace-nowrap" for="sort">{{ t('label.sort_by') }}</label>
            <div class="relative">
              <select
                v-model="sortBy"
                class="appearance-none bg-white dark:bg-slate-800 border border-border-light dark:border-slate-700 text-text-main dark:text-white text-sm rounded-lg focus:ring-primary focus:border-primary block w-full pl-3 pr-8 py-2 cursor-pointer shadow-sm"
                id="sort"
              >
                <option value="recomendado">{{ t('label.recommended') }}</option>
                <option value="precio-asc">{{ t('label.price_low_to_high') }}</option>
                <option value="precio-desc">{{ t('label.price_high_to_low') }}</option>
              </select>
              <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-text-main dark:text-white">
                <span class="material-icons text-[20px]">expand_more</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Vehicles Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <article
            v-for="vehicle in sortedVehicles"
            :key="vehicle.id"
            class="group bg-white dark:bg-surface-dark rounded-xl border border-border-light dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
          >
            <!-- Vehicle Image -->
            <div class="relative h-48 overflow-hidden bg-gray-100 dark:bg-slate-800">
              <div class="absolute top-3 left-3 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200 text-xs font-bold px-2 py-1 rounded">
                {{ vehicle.categoria }}
              </div>
              <div
                class="w-full h-full bg-center bg-contain bg-no-repeat group-hover:scale-105 transition-transform duration-500"
                :style="{ backgroundImage: `url('${getVehicleImage(vehicle)}')` }"
              ></div>
            </div>

            <!-- Vehicle Info -->
            <div class="p-5 flex flex-col flex-grow">
              <div class="mb-4">
                <h3 class="text-lg font-bold text-text-main dark:text-white leading-tight">{{ vehicle.marca }} {{ vehicle.modelo }}</h3>
                <p class="text-xs text-text-muted dark:text-slate-400 mt-1 font-medium uppercase tracking-wide">{{ vehicle.categoria }}</p>
              </div>

              <!-- Features Grid -->
              <div class="grid grid-cols-2 gap-y-3 gap-x-2 mb-6">
                <div class="flex items-center gap-2 text-sm text-text-main/80 dark:text-slate-300">
                  <span class="material-icons text-text-muted dark:text-slate-400 text-[18px]">person</span>
                  <span>{{ vehicle.capacidad_pasajeros }} {{ t('vehicles.seats') }}</span>
                </div>
                <div class="flex items-center gap-2 text-sm text-text-main/80 dark:text-slate-300">
                  <span class="material-icons text-text-muted dark:text-slate-400 text-[18px]">work</span>
                  <span>{{ vehicle.maletas }} {{ t('vehicles.luggage') }}</span>
                </div>
                <div class="flex items-center gap-2 text-sm text-text-main/80 dark:text-slate-300">
                  <span class="material-icons text-text-muted dark:text-slate-400 text-[18px]">{{ vehicle.transmision === 'Manual' ? 'settings' : 'settings_suggest' }}</span>
                  <span>{{ translateDynamic(vehicle.transmision, 'transmission') }}</span>
                </div>
                <div v-if="vehicle.aire_acondicionado" class="flex items-center gap-2 text-sm text-text-main/80 dark:text-slate-300">
                  <span class="material-icons text-text-muted dark:text-slate-400 text-[18px]">ac_unit</span>
                  <span>{{ t('vehicles.ac') }}</span>
                </div>
              </div>

              <!-- Price Section -->
              <div class="mt-auto pt-4 border-t border-border-light dark:border-slate-700">
                <div class="flex items-end justify-between gap-4">
                  <div>
                    <div class="flex items-baseline gap-1">
                      <span class="text-2xl font-bold text-primary dark:text-brand-yellow">${{ getVehiclePricePerDay(vehicle) }}</span>
                      <span class="text-sm text-text-muted dark:text-slate-400">{{ t('vehicles.per_day') }}</span>
                    </div>
                    <p class="text-xs text-text-muted dark:text-slate-400 mt-0.5">{{ t('vehicles.total') }} ${{ calculateVehiclePrice(vehicle) }}</p>
                  </div>
                  <button
                    @click="selectVehicle(vehicle)"
                    class="bg-primary hover:opacity-90 dark:hover:opacity-80 text-accent text-sm font-bold py-2.5 px-6 rounded-lg transition-all shadow-sm"
                  >
                    {{ t('label.rent') }}
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>

        <!-- Empty State -->
        <div v-if="filteredVehicles.length === 0" class="flex-1 flex items-center justify-center">
          <div class="text-center">
            <span class="material-icons text-6xl text-text-muted/50 mb-4">directions_car</span>
            <h3 class="text-xl font-bold text-text-main dark:text-white mb-2">{{ t('vehicles.no_results') }}</h3>
            <p class="text-sm text-text-muted dark:text-slate-400">{{ currentLanguage === 'es' ? 'Intenta cambiar tus criterios de búsqueda' : 'Try changing your search criteria' }}</p>
          </div>
        </div>
      </div>
    </main>

  </div>
</template>

<script setup lang="ts">
import type { Vehicle } from '~/composables/useReservation'

definePageMeta({
  layout: 'default'
})

useHead({
  title: 'Vehículos - Quitus Rent a Car',
  meta: [
    {
      name: 'description',
      content: 'Selecciona el vehículo perfecto para tu viaje en Ecuador'
    }
  ]
})

const { getSearchParams, saveSelectedVehicle, calculateDays, calculateTotalPrice, getPriceForDays, formatDate, enrichVehicle } = useReservation()
const { currentLanguage, t, translateDynamic } = useLanguage()
const router = useRouter()
const config = useRuntimeConfig()

// State
const vehicles = ref<Vehicle[]>([])
const searchParams = ref<any>(null)
const daysCount = ref(1)
const sortBy = ref('recomendado')

const filters = ref({
  categories: [],
  transmissions: [],
  features: []
})

const categories = ref(['ECONOMICOS', 'SEDANES', 'SUV', 'LUJO'])

// Computed
const filteredVehicles = computed(() => {
  let result = [...vehicles.value]

  // Apply category filter
  if (filters.value.categories.length > 0) {
    result = result.filter(v => filters.value.categories.includes(v.categoria))
  }

  // Apply transmission filter
  if (filters.value.transmissions.length > 0) {
    result = result.filter(v => filters.value.transmissions.includes(v.transmision))
  }

  // Apply features filter
  if (filters.value.features.length > 0) {
    if (filters.value.features.includes('Aire Acondicionado')) {
      result = result.filter(v => v.aire_acondicionado)
    }
  }

  return result
})

const sortedVehicles = computed(() => {
  const sorted = [...filteredVehicles.value]

  switch (sortBy.value) {
    case 'precio-asc':
      return sorted.sort((a, b) => a.precio_dia - b.precio_dia)
    case 'precio-desc':
      return sorted.sort((a, b) => b.precio_dia - a.precio_dia)
    default:
      return sorted
  }
})

// Methods
const getVehicleImage = (vehicle: Vehicle): string => {
  // Use actual image from Strapi
  if (vehicle.imagen?.url) {
    const url = vehicle.imagen.url
    // If URL starts with /, prepend apiBase. Otherwise use as-is (full URL)
    if (url.startsWith('/')) {
      return `${config.public.apiBase}${url}`
    }
    return url
  }
  // Fallback to simple placeholder
  return 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23e0e0e0" width="200" height="200"/%3E%3C/svg%3E'
}

const getVehiclePricePerDay = (vehicle: Vehicle): number => {
  const { getPriceForDays } = useReservation()
  return getPriceForDays(vehicle, daysCount.value)
}

const calculateVehiclePrice = (vehicle: Vehicle): number => {
  return calculateTotalPrice(vehicle, daysCount.value)
}

const selectVehicle = (vehicle: Vehicle) => {
  const selectedVehicle = {
    ...vehicle,
    dias: daysCount.value,
    precioTotal: calculateVehiclePrice(vehicle)
  }
  saveSelectedVehicle(selectedVehicle)
  navigateTo('/reservas')
}

const resetFilters = () => {
  filters.value = {
    categories: [],
    transmissions: [],
    features: []
  }
}

// Load vehicles on mount
onMounted(async () => {
  // Load search params from sessionStorage
  searchParams.value = getSearchParams()
  console.log('Search params loaded:', searchParams.value)

  if (!searchParams.value) {
    console.log('No search params found, redirecting to home')
    await navigateTo('/')
    return
  }

  daysCount.value = calculateDays(
    searchParams.value.pickupDate,
    searchParams.value.dropoffDate,
    searchParams.value.pickupTime,
    searchParams.value.dropoffTime
  )
  console.log('Days calculated:', daysCount.value, 'from', searchParams.value.pickupDate, searchParams.value.pickupTime, 'to', searchParams.value.dropoffDate, searchParams.value.dropoffTime)

  try {
    const response = await fetch(`${config.public.apiBase}/api/vehiculos?populate=imagen`)
    const json = await response.json()
    // Handle both formats: direct array or { data: [...] }
    const vehiclesData = Array.isArray(json) ? json : (json.data || [])
    vehicles.value = vehiclesData.map(enrichVehicle)
  } catch (error) {
    console.error('Error fetching vehicles:', error)
    vehicles.value = []
  }
})
</script>

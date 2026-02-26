<template>
  <div class="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark">
    <!-- Header -->
    <header class="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-border-light dark:border-slate-800 bg-surface-light dark:bg-surface-dark px-4 md:px-10 py-3 shadow-sm">
      <div class="flex items-center gap-4">
        
      </div>

    </header>

    <!-- Main Content -->
    <main class="flex-grow layout-container flex flex-col items-center py-8 px-4 md:px-6 lg:px-40">
      <div class="w-full max-w-[1200px] flex flex-col gap-8">
        <!-- Progress Bar -->
        <div class="w-full">
          <div class="flex flex-col gap-2">
            <div class="flex gap-6 justify-between items-end">
              <p class="text-text-main dark:text-white text-base font-medium leading-normal">{{ t('reservation.step') }}</p>
              <span class="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">{{ t('reservation.next_step') }}</span>
            </div>
            <div class="rounded-full bg-slate-200 dark:bg-slate-700 h-2 overflow-hidden">
              <div class="h-full rounded-full bg-brand-yellow transition-all duration-500" style="width: 50%;"></div>
            </div>
          </div>
        </div>

        <!-- Content Grid -->
        <div class="flex flex-col lg:flex-row gap-8 items-start">
          <!-- Left Column -->
          <div class="flex flex-col gap-6 flex-1 w-full min-w-0">
            <!-- Title -->
            <div>
              <h1 class="text-text-main dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em] mb-2">{{ t('reservation.summary_title') }}</h1>
              <p class="text-text-muted dark:text-slate-400 text-base font-normal leading-normal">{{ t('reservation.summary_desc') }}</p>
            </div>

            <!-- Vehicle Selection Card -->
            <div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-slate-800 p-6">
              <div class="flex justify-between items-center mb-4">
                <h3 class="text-lg font-bold text-text-main dark:text-white">{{ t('reservation.vehicle_selected') }}</h3>
                <NuxtLink to="/vehiculos" class="text-primary text-sm font-bold hover:underline">{{ t('reservation.change_vehicle') }}</NuxtLink>
              </div>
              <div class="flex flex-col md:flex-row gap-6">
                <!-- Vehicle Image -->
                <div class="w-full md:w-1/3 aspect-[4/3] rounded-lg bg-slate-100 dark:bg-slate-800 overflow-hidden relative">
                  <div
                    class="w-full h-full bg-center bg-contain bg-no-repeat"
                    :style="{ backgroundImage: `url('${getVehicleImage()}')` }"
                  ></div>
                </div>

                <!-- Vehicle Details -->
                <div class="flex-1 flex flex-col gap-3">
                  <div>
                    <h4 class="text-2xl font-bold text-text-main dark:text-white">{{ selectedVehicle?.marca }} {{ selectedVehicle?.modelo }}</h4>
                    <p class="text-text-muted dark:text-slate-400 text-sm">{{ translateDynamic(selectedVehicle?.categoria, 'category') }} {{ t('reservation.or_similar') }}</p>
                  </div>

                  <!-- Features Tags -->
                  <div class="flex flex-wrap gap-2 mt-2">
                    <div class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-border-light dark:border-slate-700 pl-2 pr-3">
                      <span class="material-icons text-slate-600 dark:text-slate-300 text-[18px]">{{ selectedVehicle?.transmision === 'Manual' ? 'settings' : 'settings_suggest' }}</span>
                      <p class="text-text-main dark:text-slate-200 text-xs font-medium">{{ translateDynamic(selectedVehicle?.transmision, 'transmission') }}</p>
                    </div>
                    <div class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-border-light dark:border-slate-700 pl-2 pr-3">
                      <span class="material-icons text-slate-600 dark:text-slate-300 text-[18px]">group</span>
                      <p class="text-text-main dark:text-slate-200 text-xs font-medium">{{ selectedVehicle?.capacidad_pasajeros }} {{ t('vehicles.seats') }}</p>
                    </div>
                    <div class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-border-light dark:border-slate-700 pl-2 pr-3">
                      <span class="material-icons text-slate-600 dark:text-slate-300 text-[18px]">luggage</span>
                      <p class="text-text-main dark:text-slate-200 text-xs font-medium">{{ selectedVehicle?.maletas }} {{ t('vehicles.luggage') }}</p>
                    </div>
                    <div v-if="selectedVehicle?.aire_acondicionado" class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-border-light dark:border-slate-700 pl-2 pr-3">
                      <span class="material-icons text-slate-600 dark:text-slate-300 text-[18px]">ac_unit</span>
                      <p class="text-text-main dark:text-slate-200 text-xs font-medium">{{ t('vehicles.ac') }}</p>
                    </div>
                  </div>

                  <!-- Free Cancellation -->
                  <div class="mt-2 flex items-center gap-2 text-green-600 dark:text-green-400 text-sm font-medium">
                    <span class="material-icons text-[18px]">check_circle</span>
                    <span>{{ t('reservation.free_cancellation') }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Trip Details Card -->
            <div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-slate-800 p-6">
              <div class="flex justify-between items-center mb-6">
                <h3 class="text-lg font-bold text-text-main dark:text-white">{{ t('reservation.trip_details') }}</h3>
                <NuxtLink to="/" class="text-primary text-sm font-bold hover:underline">{{ t('reservation.edit_trip') }}</NuxtLink>
              </div>

              <!-- Timeline -->
              <div class="relative flex flex-col gap-8 pl-4 border-l-2 border-border-light dark:border-slate-700 ml-3">
                <!-- Pickup -->
                <div class="relative">
                  <div class="absolute -left-[25px] top-0 bg-primary text-white rounded-full p-1 border-4 border-white dark:border-surface-dark shadow-sm">
                    <span class="material-icons text-[16px] block">flight_takeoff</span>
                  </div>
                  <div class="flex flex-col gap-1">
                    <p class="text-xs uppercase tracking-wide font-bold text-slate-500 dark:text-slate-400">{{ t('reservation.pickup') }}</p>
                    <p class="text-text-main dark:text-white text-base font-bold">{{ searchParams?.pickupLocation || t('reservation.not_specified') }}</p>
                    <p class="text-text-muted dark:text-slate-400 text-sm">{{ formatDate(searchParams?.pickupDate || '') }}{{ searchParams?.pickupTime ? ` • ${searchParams.pickupTime}` : '' }}</p>
                  </div>
                </div>

                <!-- Dropoff -->
                <div class="relative">
                  <div class="absolute -left-[25px] top-0 bg-slate-800 dark:bg-slate-600 text-white rounded-full p-1 border-4 border-white dark:border-surface-dark shadow-sm">
                    <span class="material-icons text-[16px] block">flight_land</span>
                  </div>
                  <div class="flex flex-col gap-1">
                    <p class="text-xs uppercase tracking-wide font-bold text-slate-500 dark:text-slate-400">{{ t('reservation.dropoff') }}</p>
                    <p class="text-text-main dark:text-white text-base font-bold">{{ searchParams?.dropoffLocation || t('reservation.not_specified') }}</p>
                    <p class="text-text-muted dark:text-slate-400 text-sm">{{ formatDate(searchParams?.dropoffDate || '') }}{{ searchParams?.dropoffTime ? ` • ${searchParams.dropoffTime}` : '' }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Extras and Coverage Card -->
            <div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-slate-800 p-6">
              <h3 class="text-lg font-bold text-text-main dark:text-white mb-6">{{ t('reservation.extras_coverage') }}</h3>

              <!-- Insurance Selection -->
              <div class="mb-8">
                <h4 class="text-sm font-bold text-text-main dark:text-slate-300 mb-4 uppercase tracking-wide">{{ t('reservation.select_insurance') }}</h4>
                <div class="grid grid-cols-1 md:grid-cols-1 gap-4">
                  <!-- Insurance Option A: No Protection -->
                  <div class="border border-border-light dark:border-slate-700 rounded-lg overflow-hidden">
                    <label class="cursor-pointer relative flex flex-col p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                      <div class="flex justify-between items-start mb-2">
                        <div class="flex-1">
                          <span class="font-bold text-primary dark:text-white">{{ t('reservation.insurance_a') }}</span>
                          <p class="text-xs text-slate-600 dark:text-slate-400 mt-1">{{ t('reservation.insurance_a_coverage') }}</p>
                        </div>
                        <div class="flex items-center gap-3 ml-4">
                          <span class="font-bold text-primary dark:text-white whitespace-nowrap">$0{{ t('vehicles.per_day') }}</span>
                          <input v-model="selectedInsurance" value="basico" type="radio" class="text-primary focus:ring-primary accent-primary"/>
                        </div>
                      </div>
                    </label>
                    <div v-if="expandedInsurance === 'basico'" class="border-t border-border-light dark:border-slate-700 px-4 py-3 bg-slate-50 dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line">
                      {{ t('reservation.insurance_a_details') }}
                    </div>
                    <button
                      @click="expandedInsurance = expandedInsurance === 'basico' ? '' : 'basico'"
                      class="w-full px-4 py-2 text-primary dark:text-brand-yellow text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-t border-border-light dark:border-slate-700"
                    >
                      {{ expandedInsurance === 'basico' ? '▼' : '▶' }} {{ t('reservation.insurance_more_info') }}
                    </button>
                  </div>

                  <!-- Insurance Option B: CDW -->
                  <div class="border border-border-light dark:border-slate-700 rounded-lg overflow-hidden">
                    <label class="cursor-pointer relative flex flex-col p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                      <div class="flex justify-between items-start mb-2">
                        <div class="flex-1">
                          <span class="font-bold text-primary dark:text-white">{{ t('reservation.insurance_b') }}</span>
                          <p class="text-xs text-slate-600 dark:text-slate-400 mt-1">{{ t('reservation.insurance_b_coverage') }}</p>
                        </div>
                        <div class="flex items-center gap-3 ml-4">
                          <span class="font-bold text-primary dark:text-white whitespace-nowrap">$10{{ t('vehicles.per_day') }}</span>
                          <input v-model="selectedInsurance" value="estandar" type="radio" class="text-primary focus:ring-primary accent-primary"/>
                        </div>
                      </div>
                    </label>
                    <div v-if="expandedInsurance === 'estandar'" class="border-t border-border-light dark:border-slate-700 px-4 py-3 bg-slate-50 dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line">
                      {{ t('reservation.insurance_b_details') }}
                    </div>
                    <button
                      @click="expandedInsurance = expandedInsurance === 'estandar' ? '' : 'estandar'"
                      class="w-full px-4 py-2 text-primary dark:text-brand-yellow text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-t border-border-light dark:border-slate-700"
                    >
                      {{ expandedInsurance === 'estandar' ? '▼' : '▶' }} {{ t('reservation.insurance_more_info') }}
                    </button>
                  </div>

                  <!-- Insurance Option C: MDW -->
                  <div class="border border-border-light dark:border-slate-700 rounded-lg overflow-hidden">
                    <label class="cursor-pointer relative flex flex-col p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                      <div class="flex justify-between items-start mb-2">
                        <div class="flex-1">
                          <span class="font-bold text-primary dark:text-white">{{ t('reservation.insurance_c') }}</span>
                          <p class="text-xs text-slate-600 dark:text-slate-400 mt-1">{{ t('reservation.insurance_c_coverage') }}</p>
                        </div>
                        <div class="flex items-center gap-3 ml-4">
                          <span class="font-bold text-primary dark:text-white whitespace-nowrap">$30{{ t('vehicles.per_day') }}</span>
                          <input v-model="selectedInsurance" value="premium" type="radio" class="text-primary focus:ring-primary accent-primary"/>
                        </div>
                      </div>
                    </label>
                    <div v-if="expandedInsurance === 'premium'" class="border-t border-border-light dark:border-slate-700 px-4 py-3 bg-slate-50 dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line">
                      {{ t('reservation.insurance_c_details') }}
                    </div>
                    <button
                      @click="expandedInsurance = expandedInsurance === 'premium' ? '' : 'premium'"
                      class="w-full px-4 py-2 text-primary dark:text-brand-yellow text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-t border-border-light dark:border-slate-700"
                    >
                      {{ expandedInsurance === 'premium' ? '▼' : '▶' }} {{ t('reservation.insurance_more_info') }}
                    </button>
                  </div>
                </div>
              </div>

              <!-- Additionals -->
              <div>
                <h4 class="text-sm font-bold text-text-main dark:text-slate-300 mb-4 uppercase tracking-wide">{{ t('reservation.additionals') }}</h4>
                <div class="space-y-3">
                  <div class="flex items-center justify-between p-3 border border-border-light dark:border-slate-700 rounded-lg transition-colors hover:bg-slate-50 dark:hover:bg-slate-800">
                    <div class="flex items-center gap-3">
                      <input v-model="extras.babySeat" type="checkbox" class="rounded border-border-light text-primary focus:ring-primary accent-primary"/>
                      <div>
                        <p class="font-medium text-text-main dark:text-white">{{ t('reservation.baby_seat') }}</p>
                        <p class="text-xs text-slate-500 dark:text-slate-400">{{ t('reservation.baby_seat_desc') }}</p>
                      </div>
                    </div>
                    <span class="font-bold text-primary dark:text-white">$5/{{ t('vehicles.per_day').substring(1) }}</span>
                  </div>
                  <div class="flex items-center justify-between p-3 border border-border-light dark:border-slate-700 rounded-lg transition-colors hover:bg-slate-50 dark:hover:bg-slate-800">
                    <div class="flex items-center gap-3">
                      <input v-model="extras.additionalDriver" type="checkbox" class="rounded border-border-light text-primary focus:ring-primary accent-primary"/>
                      <div>
                        <p class="font-medium text-text-main dark:text-white">{{ t('reservation.extra_driver') }}</p>
                        <p class="text-xs text-slate-500 dark:text-slate-400">{{ t('reservation.extra_driver_desc') }}</p>
                      </div>
                    </div>
                    <span class="font-bold text-primary dark:text-white">$12/{{ t('vehicles.per_day').substring(1) }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Driver Information Card - Only visible when Additional Driver is selected -->
            <div v-if="extras.additionalDriver" class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-slate-800 p-6">
              <h3 class="text-lg font-bold text-text-main dark:text-white mb-6">{{ t('reservation.driver_info') }}</h3>
              <form class="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div class="flex flex-col gap-1">
                  <label class="text-sm font-medium text-slate-700 dark:text-slate-300">{{ t('reservation.driver_first_name') }}</label>
                  <input v-model="driverInfo.firstName" class="w-full rounded-lg border border-border-light dark:border-slate-600 bg-white dark:bg-slate-800 text-text-main dark:text-white focus:border-primary focus:ring-primary" :placeholder="t('reservation.driver_first_name')" type="text"/>
                </div>
                <div class="flex flex-col gap-1">
                  <label class="text-sm font-medium text-slate-700 dark:text-slate-300">{{ t('reservation.driver_last_name') }}</label>
                  <input v-model="driverInfo.lastName" class="w-full rounded-lg border border-border-light dark:border-slate-600 bg-white dark:bg-slate-800 text-text-main dark:text-white focus:border-primary focus:ring-primary" :placeholder="t('reservation.driver_last_name')" type="text"/>
                </div>
                <div class="flex flex-col gap-1">
                  <label class="text-sm font-medium text-slate-700 dark:text-slate-300">{{ t('reservation.driver_email') }}</label>
                  <input v-model="driverInfo.email" class="w-full rounded-lg border border-border-light dark:border-slate-600 bg-white dark:bg-slate-800 text-text-main dark:text-white focus:border-primary focus:ring-primary" placeholder="email@example.com" type="email"/>
                </div>
                <div class="flex flex-col gap-1">
                  <label class="text-sm font-medium text-slate-700 dark:text-slate-300">{{ t('reservation.driver_phone') }}</label>
                  <input v-model="driverInfo.phone" class="w-full rounded-lg border border-border-light dark:border-slate-600 bg-white dark:bg-slate-800 text-text-main dark:text-white focus:border-primary focus:ring-primary" :placeholder="currentLanguage === 'es' ? '+593 (99) 000-0000' : '+1 (555) 000-0000'" type="tel"/>
                </div>
                <div class="flex items-center gap-2 col-span-1 md:col-span-2 mt-2">
                  <input v-model="driverInfo.ageConfirmed" id="age-confirm" type="checkbox" class="rounded border-border-light text-primary focus:ring-primary accent-primary"/>
                  <label class="text-sm text-slate-600 dark:text-slate-400 cursor-pointer" for="age-confirm">{{ t('reservation.age_confirmation') }}</label>
                </div>
              </form>
            </div>
          </div>

          <!-- Right Column - Price Breakdown Sticky -->
          <div class="w-full lg:w-[380px] shrink-0 lg:sticky lg:top-24 h-fit flex flex-col gap-6">
            <!-- Price Breakdown Card -->
            <div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg border border-border-light dark:border-slate-800 p-6">
              <h3 class="text-lg font-bold text-text-main dark:text-white mb-4 pb-4 border-b border-border-light dark:border-slate-700">{{ t('reservation.price_breakdown') }}</h3>
              <div class="flex flex-col gap-3 mb-6">
                <div class="flex justify-between items-center text-sm">
                  <span class="text-slate-600 dark:text-slate-300">{{ t('reservation.vehicle_rental') }} ({{ selectedVehicle?.dias }} {{ selectedVehicle?.dias === 1 ? t('vehicles.per_day').substring(1) : t('vehicles.per_day').substring(1) + 's' }})</span>
                  <span class="text-text-main dark:text-white font-medium">${{ vehicleRentalPrice.toFixed(2) }}</span>
                </div>
                <div v-if="insurancePrice > 0" class="flex justify-between items-center text-sm">
                  <span class="text-slate-600 dark:text-slate-300">{{ t('reservation.insurance') }} ({{ selectedVehicle?.dias }} {{ selectedVehicle?.dias === 1 ? t('vehicles.per_day').substring(1) : t('vehicles.per_day').substring(1) + 's' }})</span>
                  <span class="text-text-main dark:text-white font-medium">${{ insurancePrice.toFixed(2) }}</span>
                </div>
                <div v-if="extrasPrice > 0" class="flex justify-between items-center text-sm">
                  <span class="text-slate-600 dark:text-slate-300">{{ t('reservation.additionals_price') }} ({{ selectedVehicle?.dias }} {{ selectedVehicle?.dias === 1 ? t('vehicles.per_day').substring(1) : t('vehicles.per_day').substring(1) + 's' }})</span>
                  <span class="text-text-main dark:text-white font-medium">${{ extrasPrice.toFixed(2) }}</span>
                </div>
                <div class="flex justify-between items-center text-sm">
                  <span class="text-slate-600 dark:text-slate-300">{{ t('reservation.taxes_fees') }}</span>
                  <span class="text-text-main dark:text-white font-medium">${{ taxesPrice.toFixed(2) }}</span>
                </div>
                <div class="flex justify-between items-center text-sm text-green-600 dark:text-green-400">
                  <span class="font-medium">{{ t('reservation.online_discount') }}</span>
                  <span class="font-medium">-${{ discountPrice.toFixed(2) }}</span>
                </div>
              </div>
              <div class="border-t border-dashed border-border-light dark:border-slate-700 pt-4 mb-6">
                <div class="flex justify-between items-end">
                  <div>
                    <p class="text-sm text-slate-500 dark:text-slate-400">{{ t('reservation.summary_total_price') }}</p>
                    <p class="text-3xl font-black text-text-main dark:text-white tracking-tight">${{ totalPrice.toFixed(2) }}</p>
                  </div>
                  <span class="text-xs text-slate-400 dark:text-slate-500 mb-1">USD</span>
                </div>
              </div>
              <button
                @click="confirmReservation"
                class="w-full flex cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-brand-yellow text-primary text-base font-bold shadow-md hover:bg-yellow-300 hover:shadow-lg transition-all active:scale-[0.98]"
              >
                {{ t('reservation.continue_reservation') }}
              </button>
              <div class="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400 dark:text-slate-500">
                <span class="material-icons text-[16px]">lock</span>
                <span>{{ t('reservation.secure_ssl') }}</span>
              </div>
            </div>

            <!-- Support Card -->
            <div class="bg-primary/5 dark:bg-primary/10 rounded-xl border border-primary/20 p-5 flex items-start gap-4">
              <div class="bg-primary/10 dark:bg-primary/20 p-2 rounded-lg text-primary">
                <span class="material-icons">support_agent</span>
              </div>
              <div>
                <h4 class="text-sm font-bold text-text-main dark:text-white">{{ t('reservation.need_help') }}</h4>
                <p class="text-xs text-slate-600 dark:text-slate-300 mt-1 mb-2">{{ t('reservation.help_desc') }}</p>
                <a class="text-xs font-bold text-primary hover:underline" href="#">{{ t('reservation.contact_support') }}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

  </div>
</template>

<script setup lang="ts">
import type { SelectedVehicle, SearchParams } from '~/composables/useReservation'

definePageMeta({
  layout: 'default'
})

useHead({
  title: 'Resumen de Reserva - Quitus Rent a Car',
  meta: [
    {
      name: 'description',
      content: 'Revisa y confirma los detalles de tu reserva'
    }
  ]
})

const { getSearchParams, getSelectedVehicle, formatDate } = useReservation()
const { currentLanguage, t, translateDynamic } = useLanguage()
const router = useRouter()
const config = useRuntimeConfig()

// State
const selectedVehicle = ref<SelectedVehicle | null>(null)
const searchParams = ref<SearchParams | null>(null)

const selectedInsurance = ref('basico')
const expandedInsurance = ref('')
const extras = ref({
  babySeat: false,
  additionalDriver: false
})

const driverInfo = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  ageConfirmed: false
})

// Insurance prices
const insurancePrices: Record<string, number> = {
  basico: 0,
  estandar: 10,
  premium: 30
}

// Computed prices
const vehicleRentalPrice = computed(() => {
  return selectedVehicle.value?.precioTotal || 0
})

const insurancePrice = computed(() => {
  const price = insurancePrices[selectedInsurance.value]
  return (price * (selectedVehicle.value?.dias || 1))
})

const extrasPrice = computed(() => {
  let total = 0
  if (extras.value.babySeat) {
    total += 5 * (selectedVehicle.value?.dias || 1)
  }
  if (extras.value.additionalDriver) {
    total += 12 * (selectedVehicle.value?.dias || 1)
  }
  return total
})

const taxesPrice = computed(() => {
  const subtotal = vehicleRentalPrice.value + insurancePrice.value + extrasPrice.value
  return Math.round(subtotal * 0.12 * 100) / 100
})

const discountPrice = computed(() => {
  const subtotal = vehicleRentalPrice.value + insurancePrice.value + extrasPrice.value + taxesPrice.value
  return Math.round(subtotal * 0.08 * 100) / 100
})

const totalPrice = computed(() => {
  return vehicleRentalPrice.value + insurancePrice.value + extrasPrice.value + taxesPrice.value - discountPrice.value
})

// Methods
const getVehicleImage = (): string => {
  // Use actual image from Strapi
  if (selectedVehicle.value?.imagen?.url) {
    return `${config.public.apiBase}${selectedVehicle.value.imagen.url}`
  }
  // Fallback to simple placeholder
  return 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23e0e0e0" width="200" height="200"/%3E%3C/svg%3E'
}

const confirmReservation = async () => {
  const { saveDriverInfo } = useReservation()
  const { success, error: showError } = useToast()

  // Only validate driver info if Additional Driver is selected
  if (extras.value.additionalDriver) {
    if (!driverInfo.value.firstName || !driverInfo.value.lastName || !driverInfo.value.email || !driverInfo.value.phone) {
      showError('Por favor completa toda la información del conductor adicional')
      return
    }

    if (!driverInfo.value.ageConfirmed) {
      showError('Debes confirmar que el conductor adicional tiene entre 25 y 70 años')
      return
    }
  }

  // Save driver info to session storage
  saveDriverInfo(driverInfo.value)

  success('Información guardada, continuando...')

  // Navigate to registration page after toast duration
  // Toast default duration is 3000ms, so use slightly longer timeout
  setTimeout(() => {
    navigateTo('/registro')
  }, 3500)
}

// Load data on mount
onMounted(() => {
  selectedVehicle.value = getSelectedVehicle()
  searchParams.value = getSearchParams()

  if (!selectedVehicle.value || !searchParams.value) {
    navigateTo('/')
  }
})
</script>
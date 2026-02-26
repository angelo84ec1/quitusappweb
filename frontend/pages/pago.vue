<template>
  <div class="bg-background-light dark:bg-background-dark min-h-screen flex flex-col">
    <!-- Main Content -->
    <main class="flex-grow layout-container flex flex-col items-center py-8 px-4 md:px-6 lg:px-40">
      <div class="w-full max-w-[1200px] flex flex-col gap-8">
        <!-- Progress Bar -->
        <div class="w-full">
          <div class="flex flex-col gap-2">
            <div class="flex gap-6 justify-between items-end">
              <p class="text-text-main dark:text-white text-base font-medium leading-normal">{{ t('payment.step') }}</p>
              <span class="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">{{ t('payment.final') }}</span>
            </div>
            <div class="rounded-full bg-slate-200 dark:bg-slate-700 h-2 overflow-hidden">
              <div class="h-full rounded-full bg-brand-yellow transition-all duration-500" style="width: 100%;"></div>
            </div>
          </div>
        </div>

        <!-- Content Grid -->
        <div class="flex flex-col lg:flex-row gap-8 items-start">
          <!-- Left Column -->
          <div class="flex flex-col gap-6 flex-1 w-full min-w-0">
            <!-- Title -->
            <div>
              <h1 class="text-text-main dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em] mb-2">{{ t('payment.title') }}</h1>
              <p class="text-text-muted dark:text-slate-400 text-base font-normal leading-normal">{{ t('payment.subtitle') }}</p>
            </div>

            <!-- Payment Method Selection -->
            <div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-slate-800 p-6">
              <h3 class="text-lg font-bold mb-4 text-text-main dark:text-white">{{ t('payment.method') }}</h3>
              <div class="grid grid-cols-2 gap-4 mb-6">
                <!-- PayPal Option -->
                <label class="cursor-pointer relative">
                  <input v-model="paymentMethod" value="paypal" class="peer sr-only" name="payment_method" type="radio" />
                  <div class="flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-border-light dark:border-slate-700 p-6 hover:bg-slate-50 dark:hover:bg-slate-800 peer-checked:border-primary peer-checked:bg-primary/5 transition-all h-full">
                    <!-- PayPal Logo SVG -->
                    <svg class="w-16 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9.5 7C9.5 6.72386 9.72386 6.5 10 6.5H16.5C17.3284 6.5 18 7.17157 18 8V16C18 16.8284 17.3284 17.5 16.5 17.5H10C9.72386 17.5 9.5 17.2761 9.5 17V7Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
                      <path d="M11 10H15M11 13H14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                      <path d="M8 12H7C6.44772 12 6 11.5523 6 11V9C6 8.44772 6.44772 8 7 8H8" stroke="currentColor" stroke-width="1.5"/>
                    </svg>
                    <span class="text-sm font-semibold text-text-main dark:text-white">{{ t('payment.method_paypal') }}</span>
                  </div>
                </label>

                <!-- Pay Later Option -->
                <label class="cursor-pointer relative">
                  <input v-model="paymentMethod" value="later" class="peer sr-only" name="payment_method" type="radio" />
                  <div class="flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-border-light dark:border-slate-700 p-6 hover:bg-slate-50 dark:hover:bg-slate-800 peer-checked:border-primary peer-checked:bg-primary/5 transition-all h-full">
                    <span class="material-icons text-4xl text-primary dark:text-brand-yellow">schedule</span>
                    <span class="text-sm font-semibold text-text-main dark:text-white">{{ t('payment.method_later') }}</span>
                  </div>
                </label>
              </div>
            </div>


            <!-- Promo Code -->
            <div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-slate-800 px-6 py-4">
              <details class="group">
                <summary class="flex items-center justify-between cursor-pointer list-none text-primary font-bold">
                  <span>{{ t('payment.promo_code') }}</span>
                  <span class="material-icons transition-transform group-open:rotate-180">expand_more</span>
                </summary>
                <div class="pt-4 flex gap-2">
                  <input
                    v-model="promoCode"
                    class="flex-1 rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary dark:text-white transition-all"
                    :placeholder="t('payment.promo_input')"
                    type="text"
                  />
                  <button
                    @click="applyPromo"
                    class="bg-slate-100 dark:bg-slate-800 text-text-main dark:text-white font-bold px-6 py-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    type="button"
                  >
                    {{ t('payment.apply') }}
                  </button>
                </div>
              </details>
            </div>

            <!-- Error Message -->
            <div v-if="errorMessage" class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 text-sm text-red-600 dark:text-red-400">
              {{ errorMessage }}
            </div>

            <!-- Submit Button -->
            <button
              @click="confirmPayment"
              :disabled="isLoading"
              class="w-full flex items-center justify-center h-12 rounded-lg bg-primary hover:bg-primary/90 active:scale-95 transition-all duration-200 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-base"
            >
              <span v-if="!isLoading">{{ t('payment.button') }}</span>
              <span v-else>{{ t('payment.processing') }}</span>
            </button>
          </div>

          <!-- Right Column - Order Summary -->
          <aside class="w-full lg:w-1/3">
            <div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-slate-800 p-6">
            <h2 class="text-lg font-bold text-text-main dark:text-white mb-6">{{ t('payment.summary') }}</h2>

            <!-- Vehicle Info -->
            <div class="mb-6 pb-6 border-b border-border-light dark:border-slate-700">
              <div class="aspect-video w-full bg-gray-100 rounded-lg mb-4 overflow-hidden">
                <img
                  :src="getVehicleImage(selectedVehicle)"
                  :alt="`${selectedVehicle?.marca} ${selectedVehicle?.modelo}`"
                  class="w-full h-full object-cover"
                />
              </div>
              <h3 class="font-bold text-text-main dark:text-white mb-2">{{ selectedVehicle?.marca }} {{ selectedVehicle?.modelo }}</h3>
              <p class="text-sm text-text-muted dark:text-slate-400 mb-3">{{ selectedVehicle?.categoria }}</p>

              <!-- Trip Dates -->
              <div class="space-y-2 text-sm">
                <div class="flex justify-between">
                  <span class="text-text-muted dark:text-slate-400">{{ t('payment.pickup') }}</span>
                  <span class="font-medium text-text-main dark:text-white">{{ formatDate(searchParams?.pickupDate) }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-text-muted dark:text-slate-400">{{ t('payment.dropoff') }}</span>
                  <span class="font-medium text-text-main dark:text-white">{{ formatDate(searchParams?.dropoffDate) }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-text-muted dark:text-slate-400">{{ t('payment.duration') }}</span>
                  <span class="font-medium text-text-main dark:text-white">{{ daysCount }} {{ t('payment.days') }}</span>
                </div>
              </div>
            </div>

            <!-- Price Breakdown -->
            <div class="space-y-3 mb-6 pb-6 border-b border-border-light dark:border-slate-700">
              <div class="flex justify-between text-sm">
                <span class="text-text-muted dark:text-slate-400">{{ t('payment.rental').replace('{days}', daysCount) }}</span>
                <span class="text-text-main dark:text-white">${{ (pricePerDay * daysCount).toFixed(2) }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-text-muted dark:text-slate-400">{{ t('payment.insurance') }}</span>
                <span class="text-text-main dark:text-white">${{ insurancePrice.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-text-muted dark:text-slate-400">{{ t('payment.extras') }}</span>
                <span class="text-text-main dark:text-white">${{ extrasPrice.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-text-muted dark:text-slate-400">{{ t('payment.taxes') }}</span>
                <span class="text-text-main dark:text-white">${{ taxesPrice.toFixed(2) }}</span>
              </div>
              <div v-if="discountPrice > 0" class="flex justify-between text-sm">
                <span class="text-green-600 dark:text-green-400">{{ t('payment.discount') }}</span>
                <span class="text-green-600 dark:text-green-400">-${{ discountPrice.toFixed(2) }}</span>
              </div>
            </div>

            <!-- Total -->
            <div class="flex justify-between items-center">
              <span class="text-lg font-bold text-text-main dark:text-white">{{ t('payment.total') }}</span>
              <span class="text-3xl font-bold text-primary dark:text-brand-yellow">${{ totalPrice.toFixed(2) }}</span>
            </div>

            <!-- Security Badge -->
            <div class="mt-6 pt-6 border-t border-border-light dark:border-slate-700 flex items-center gap-2 text-xs text-text-muted dark:text-slate-400">
              <span class="material-icons text-sm">lock</span>
              {{ t('payment.secure_badge') }}
            </div>
            </div>
          </aside>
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
  title: 'Pago - Quitus Rent a Car',
  meta: [
    {
      name: 'description',
      content: 'Complete su pago de forma segura'
    }
  ]
})

const { getSearchParams, getSelectedVehicle, getUserId, getPriceForDays, calculateDays, formatDate, clearAllBookingData } = useReservation()
const { crearPago, crearReserva } = useApi()
const { t } = useLanguage()
const config = useRuntimeConfig()

// State
const searchParams = ref<any>(null)
const selectedVehicle = ref<Vehicle | null>(null)
const userId = ref<number | null>(null)
const isLoading = ref(false)
const errorMessage = ref('')
const daysCount = ref(1)

const paymentMethod = ref('paypal')
const cardData = ref({
  name: '',
  number: '',
  expiry: '',
  cvv: ''
})
const promoCode = ref('')
const discountApplied = ref(false)
const userEmail = ref('')

// Price state
const pricePerDay = ref(0)
const insurancePrice = ref(50)
const extrasPrice = ref(0)
const discountPrice = ref(0)

// Promocional codes with discounts
const promoCodes: Record<string, number> = {
  'BIENVENIDA10': 0.05,  // 5%
  'SEMANA20': 0.08,      // 8%
  'MES150': 0.10,        // 10%
  'GRUPO15': 0.12        // 12%
}

const totalPrice = computed(() => {
  const subtotal = (pricePerDay.value * daysCount.value) + insurancePrice.value + extrasPrice.value
  const taxes = subtotal * 0.15
  const discount = discountPrice.value
  return subtotal + taxes - discount
})

const taxesPrice = computed(() => {
  const subtotal = (pricePerDay.value * daysCount.value) + insurancePrice.value + extrasPrice.value
  return subtotal * 0.12
})

// Methods
const getVehicleImage = (vehicle: Vehicle | null): string => {
  if (!vehicle) return ''
  if (vehicle.imagen?.url) {
    const url = vehicle.imagen.url
    if (url.startsWith('/')) {
      return `${config.public.apiBase}${url}`
    }
    return url
  }
  return 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23e0e0e0" width="200" height="200"/%3E%3C/svg%3E'
}

const formatCardNumber = () => {
  let value = cardData.value.number.replace(/\s/g, '')
  if (value) {
    value = value.match(/.{1,4}/g)?.join(' ') || value
    cardData.value.number = value
  }
}

const formatExpiry = () => {
  let value = cardData.value.expiry.replace(/\D/g, '')
  if (value.length >= 2) {
    value = value.slice(0, 2) + ' / ' + value.slice(2, 4)
  }
  cardData.value.expiry = value
}

const applyPromo = async () => {
  errorMessage.value = ''
  const code = promoCode.value.toUpperCase().trim()

  // Validate if code exists
  if (!promoCodes[code]) {
    errorMessage.value = 'Código promocional no válido. Finaliza tu reserva sin código promocional.'
    discountApplied.value = false
    discountPrice.value = 0
    return
  }

  // Check if user has already used this code
  if (!userEmail.value) {
    errorMessage.value = 'No se encontró tu email. Por favor recarga la página.'
    return
  }

  try {
    // Check if code has been used before by this email (stored in localStorage)
    const usedCodesKey = `promo_codes_used_${userEmail.value}`
    const usedCodes = JSON.parse(localStorage.getItem(usedCodesKey) || '[]') as string[]

    if (usedCodes.includes(code)) {
      errorMessage.value = 'Código inválido. Ya has utilizado este código. Finaliza tu reserva sin código promocional.'
      discountApplied.value = false
      discountPrice.value = 0
      return
    }

    // Apply discount
    const discountPercentage = promoCodes[code]
    const subtotal = (pricePerDay.value * daysCount.value) + insurancePrice.value + extrasPrice.value
    discountPrice.value = subtotal * discountPercentage

    // Mark code as used
    usedCodes.push(code)
    localStorage.setItem(usedCodesKey, JSON.stringify(usedCodes))

    discountApplied.value = true
    promoCode.value = '' // Clear input after successful application
  } catch (error) {
    console.error('Error applying promo code:', error)
    errorMessage.value = 'Error al aplicar el código promocional. Por favor intenta de nuevo.'
    discountApplied.value = false
    discountPrice.value = 0
  }
}

const confirmPayment = async () => {
  errorMessage.value = ''

  const { success, error: showError, loading: showLoading } = useToast()

  isLoading.value = true
  const toastId = showLoading('Procesando tu reserva...')

  try {
    // Map frontend payment method values to Strapi enum values
    const paymentMethodMap: Record<string, string> = {
      'credit_card': 'Tarjeta de Crédito',
      'paypal': 'PayPal',
      'later': 'Otro'
    }

    // Create payment record
    const paymentResponse = await crearPago({
      numero_pago: `PAY-${Date.now()}`,
      usuario: userId.value,
      monto: totalPrice.value,
      metodo_pago: paymentMethodMap[paymentMethod.value] || 'Otro',
      estado: 'Confirmado',
      fecha_pago: new Date().toISOString()
    })

    // Create reservation record
    const reservaResponse = await crearReserva({
      numeroReserva: `RES-${Date.now()}`,
      usuario: userId.value,
      vehiculo: selectedVehicle.value?.id,
      desde: searchParams.value.pickupDate,
      hasta: searchParams.value.dropoffDate,
      dias: daysCount.value,
      total: totalPrice.value,
      estado: 'Confirmada',
      lugarRetiro: searchParams.value.pickupLocation,
      lugarDevolucion: searchParams.value.dropoffLocation,
      pago: paymentResponse.id
    })

    // Clear all booking data
    clearAllBookingData()

    // Show success message
    success('¡Reserva completada exitosamente! Redirigiendo...')

    // Navigate to confirmation
    setTimeout(() => {
      navigateTo('/dashboard/reservas')
    }, 2000)
  } catch (error: any) {
    console.error('Payment error:', error)
    errorMessage.value = error.message || 'Error al procesar el pago. Por favor intenta de nuevo.'
    showError('Error procesando la reserva')
  } finally {
    isLoading.value = false
  }
}

// Load data on mount
onMounted(async () => {
  searchParams.value = getSearchParams()
  selectedVehicle.value = getSelectedVehicle()
  userId.value = getUserId()

  // Get user email from session storage (saved during registration)
  const registrationData = sessionStorage.getItem('registrationData')
  if (registrationData) {
    try {
      const data = JSON.parse(registrationData)
      userEmail.value = data.email || ''
    } catch (error) {
      console.error('Error parsing registration data:', error)
    }
  }

  if (!searchParams.value || !selectedVehicle.value || !userId.value) {
    await navigateTo('/')
    return
  }

  daysCount.value = calculateDays(searchParams.value.pickupDate, searchParams.value.dropoffDate)
  pricePerDay.value = getPriceForDays(selectedVehicle.value, daysCount.value)
})
</script>

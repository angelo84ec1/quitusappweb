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
              <p class="text-text-main dark:text-white text-base font-medium leading-normal">{{ t('register.step') }}</p>
              <span class="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">{{ t('register.next_step') }}</span>
            </div>
            <div class="rounded-full bg-slate-200 dark:bg-slate-700 h-2 overflow-hidden">
              <div class="h-full rounded-full bg-brand-yellow transition-all duration-500" style="width: 75%;"></div>
            </div>
          </div>
        </div>

        <!-- Content Grid -->
        <div class="flex flex-col lg:flex-row gap-8 items-start">
          <!-- Left Column - Main Form -->
          <div class="flex flex-col gap-6 flex-1 w-full min-w-0">
            <!-- Title -->
            <div>
              <h1 class="text-text-main dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em] mb-2">{{ t('register.title') }}</h1>
              <p class="text-text-muted dark:text-slate-400 text-base font-normal leading-normal">{{ t('register.subtitle') }}</p>
            </div>

            <!-- Form Card -->
            <div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-slate-800 p-6">
              <form @submit.prevent="submitRegistration" class="flex flex-col gap-5 w-full">
              <!-- Name and Last Name -->
              <div class="flex flex-col sm:flex-row gap-5">
                <div class="flex-1 space-y-1.5">
                  <label class="text-sm font-bold text-text-main dark:text-gray-200">{{ t('register.first_name') }}</label>
                  <div class="relative">
                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span class="material-icons text-gray-400 text-sm">person</span>
                    </div>
                    <input
                      v-model="formData.nombre"
                      type="text"
                      :placeholder="t('register.first_name_placeholder')"
                      required
                      class="pl-10 block w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white shadow-sm focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow sm:text-sm h-11"
                    />
                  </div>
                </div>
                <div class="flex-1 space-y-1.5">
                  <label class="text-sm font-bold text-text-main dark:text-gray-200">{{ t('register.last_name') }}</label>
                  <div class="relative">
                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span class="material-icons text-gray-400 text-sm">person</span>
                    </div>
                    <input
                      v-model="formData.apellido"
                      type="text"
                      :placeholder="t('register.last_name_placeholder')"
                      required
                      class="pl-10 block w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white shadow-sm focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow sm:text-sm h-11"
                    />
                  </div>
                </div>
              </div>

              <!-- Email -->
              <div class="space-y-1.5">
                <label class="text-sm font-bold text-text-main dark:text-gray-200">{{ t('register.email_label') }}</label>
                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span class="material-icons text-gray-400 text-sm">mail</span>
                  </div>
                  <input
                    v-model="formData.email"
                    type="email"
                    :placeholder="t('register.email_placeholder')"
                    required
                    class="pl-10 block w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white shadow-sm focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow sm:text-sm h-11"
                  />
                </div>
              </div>

              <!-- Phone with Country Code -->
              <div class="space-y-1.5">
                <label class="text-sm font-bold text-text-main dark:text-gray-200">{{ t('register.phone_label') }}</label>
                <div class="flex gap-3">
                  <div class="w-32">
                    <select
                      v-model="formData.codigo_pais"
                      class="block w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white shadow-sm focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow sm:text-sm h-11 px-2"
                    >
                      <!-- América del Norte -->
                      <option value="+1">🇺🇸 +1 (USA)</option>
                      <option value="+1-242">🇧🇸 +1-242 (Bahamas)</option>
                      <option value="+1-246">🇧🇧 +1-246 (Barbados)</option>
                      <option value="+1-268">🇦🇬 +1-268 (Antigua)</option>
                      <option value="+1-284">🇻🇬 +1-284 (BVI)</option>
                      <option value="+1-345">🇰🇾 +1-345 (Caimán)</option>
                      <option value="+1-441">🇧🇲 +1-441 (Bermuda)</option>
                      <option value="+1-473">🇬🇩 +1-473 (Granada)</option>
                      <option value="+1-649">🇹🇨 +1-649 (Turks)</option>
                      <option value="+1-658">🇯🇲 +1-658 (Jamaica)</option>
                      <option value="+1-664">🇲🇸 +1-664 (Montserrat)</option>
                      <option value="+1-670">🇲🇵 +1-670 (Marianas)</option>
                      <option value="+1-671">🇬🇺 +1-671 (Guam)</option>
                      <option value="+1-684">🇦🇸 +1-684 (Samoa)</option>
                      <option value="+1-721">🇸🇽 +1-721 (Sint Maarten)</option>
                      <option value="+1-758">🇱🇨 +1-758 (Sta. Lucía)</option>
                      <option value="+1-767">🇩🇲 +1-767 (Dominica)</option>
                      <option value="+1-787">🇵🇷 +1-787 (Puerto Rico)</option>
                      <option value="+1-809">🇩🇴 +1-809 (R. Dominicana)</option>
                      <option value="+1-868">🇹🇹 +1-868 (Trinidad)</option>
                      <option value="+1-869">🇰🇳 +1-869 (St. Kitts)</option>
                      <option value="+1-939">🇵🇷 +1-939 (P. Rico 2)</option>

                      <!-- América Central -->
                      <option value="+507">🇵🇦 +507 (Panamá)</option>
                      <option value="+506">🇨🇷 +506 (Costa Rica)</option>
                      <option value="+503">🇸🇻 +503 (El Salvador)</option>
                      <option value="+504">🇭🇳 +504 (Honduras)</option>
                      <option value="+505">🇳🇮 +505 (Nicaragua)</option>
                      <option value="+502">🇬🇹 +502 (Guatemala)</option>
                      <option value="+501">🇧🇿 +501 (Belice)</option>

                      <!-- América del Sur -->
                      <option value="+591">🇧🇴 +591 (Bolivia)</option>
                      <option value="+592">🇬🇾 +592 (Guyana)</option>
                      <option value="+593">🇪🇨 +593 (Ecuador)</option>
                      <option value="+595">🇵🇾 +595 (Paraguay)</option>
                      <option value="+597">🇸🇷 +597 (Surinam)</option>
                      <option value="+598">🇺🇾 +598 (Uruguay)</option>
                      <option value="+56">🇨🇱 +56 (Chile)</option>
                      <option value="+55">🇧🇷 +55 (Brasil)</option>
                      <option value="+54">🇦🇷 +54 (Argentina)</option>
                      <option value="+57">🇨🇴 +57 (Colombia)</option>
                      <option value="+58">🇻🇪 +58 (Venezuela)</option>
                      <option value="+51">🇵🇪 +51 (Perú)</option>

                      <!-- Europa -->
                      <option value="+34">🇪🇸 +34 (España)</option>
                      <option value="+39">🇮🇹 +39 (Italia)</option>
                      <option value="+33">🇫🇷 +33 (Francia)</option>
                      <option value="+49">🇩🇪 +49 (Alemania)</option>
                      <option value="+44">🇬🇧 +44 (Reino Unido)</option>
                      <option value="+43">🇦🇹 +43 (Austria)</option>
                      <option value="+41">🇨🇭 +41 (Suiza)</option>
                      <option value="+31">🇳🇱 +31 (Países Bajos)</option>
                      <option value="+32">🇧🇪 +32 (Bélgica)</option>
                      <option value="+45">🇩🇰 +45 (Dinamarca)</option>
                      <option value="+46">🇸🇪 +46 (Suecia)</option>
                      <option value="+47">🇳🇴 +47 (Noruega)</option>
                      <option value="+48">🇵🇱 +48 (Polonia)</option>
                      <option value="+30">🇬🇷 +30 (Grecia)</option>
                      <option value="+351">🇵🇹 +351 (Portugal)</option>
                      <option value="+358">🇫🇮 +358 (Finlandia)</option>
                    </select>
                  </div>
                  <div class="flex-1 relative">
                    <input
                      v-model="formData.telefono"
                      type="tel"
                      :placeholder="t('register.phone_placeholder')"
                      class="block w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white shadow-sm focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow sm:text-sm h-11 px-3"
                    />
                  </div>
                </div>
              </div>

<!-- Flight Number (Optional) -->
              <div class="space-y-1.5">
                <label class="text-sm font-bold text-text-main dark:text-gray-200">{{ t('register.flight_number') }}</label>
                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span class="material-icons text-gray-400 text-sm">flight</span>
                  </div>
                  <input
                    v-model="formData.numero_vuelo"
                    type="text"
                    :placeholder="t('register.flight_number_placeholder')"
                    class="pl-10 block w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white shadow-sm focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow sm:text-sm h-11"
                  />
                </div>
                <p class="text-xs text-text-muted">{{ t('register.flight_number_optional') }}</p>
              </div>

              <!-- Checkboxes -->
              <div class="pt-2 space-y-4">
                <!-- Terms and Conditions with Modal on Text Click -->
                <label class="flex items-start gap-3 cursor-pointer group">
                  <input
                    v-model="formData.aceptaTerminos"
                    type="checkbox"
                    required
                    class="mt-1 w-4 h-4 text-primary border-border-light rounded focus:ring-brand-yellow dark:bg-background-dark dark:border-slate-600"
                  />
                  <span
                    @click="openTermsModal"
                    class="text-sm text-text-main dark:text-gray-300 group-hover:text-primary dark:group-hover:text-brand-yellow transition-colors cursor-pointer"
                  >
                    {{ t('register.agree_terms') }}
                  </span>
                </label>

                <!-- Newsletter Subscription -->
                <label class="flex items-start gap-3 cursor-pointer group">
                  <input
                    v-model="quieroOfertas"
                    type="checkbox"
                    class="mt-1 w-4 h-4 text-primary border-border-light rounded focus:ring-brand-yellow dark:bg-background-dark dark:border-slate-600"
                  />
                  <span class="text-sm text-text-main dark:text-gray-300 group-hover:text-primary dark:group-hover:text-brand-yellow transition-colors">
                    {{ t('register.agree_offers') }}
                  </span>
                </label>
              </div>

              <!-- Requirements Modal -->
              <Teleport to="body" v-if="showTermsModal">
                <!-- Backdrop -->
                <div
                  class="fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity"
                  @click="closeTermsModal"
                ></div>

                <!-- Modal Content -->
                <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
                  <div class="bg-white dark:bg-surface-dark rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-300 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                    <!-- Header -->
                    <div class="sticky top-0 bg-primary dark:bg-slate-800 text-white p-6 flex items-center justify-between border-b border-primary/20">
                      <h2 class="text-2xl font-bold">{{ t('register.requirements_title') }}</h2>
                      <button
                        @click="closeTermsModal"
                        class="text-white hover:text-gray-200 transition"
                      >
                        <span class="material-icons">close</span>
                      </button>
                    </div>

                    <!-- Content -->
                    <div class="p-6 space-y-6">
                      <div class="space-y-4">
                        <!-- Requirement 1: Age -->
                        <div class="flex gap-4 pb-4 border-b border-border-light dark:border-slate-700">
                          <div class="flex-shrink-0">
                            <div class="flex items-center justify-center h-10 w-10 rounded-full bg-primary/10">
                              <span class="material-icons text-primary">cake</span>
                            </div>
                          </div>
                          <div>
                            <h3 class="text-lg font-bold text-text-main dark:text-white">{{ t('register.req_age') }}</h3>
                            <p class="text-sm text-slate-600 dark:text-slate-400 mt-2">{{ t('register.req_age_desc') }}</p>
                          </div>
                        </div>

                        <!-- Requirement 2: Credit Card -->
                        <div class="flex gap-4 pb-4 border-b border-border-light dark:border-slate-700">
                          <div class="flex-shrink-0">
                            <div class="flex items-center justify-center h-10 w-10 rounded-full bg-primary/10">
                              <span class="material-icons text-primary">credit_card</span>
                            </div>
                          </div>
                          <div>
                            <h3 class="text-lg font-bold text-text-main dark:text-white">{{ t('register.req_credit_card') }}</h3>
                            <p class="text-sm text-slate-600 dark:text-slate-400 mt-2">{{ t('register.req_credit_card_desc') }}</p>
                          </div>
                        </div>

                        <!-- Requirement 3: Nationality -->
                        <div class="flex gap-4 pb-4 border-b border-border-light dark:border-slate-700">
                          <div class="flex-shrink-0">
                            <div class="flex items-center justify-center h-10 w-10 rounded-full bg-primary/10">
                              <span class="material-icons text-primary">public</span>
                            </div>
                          </div>
                          <div>
                            <h3 class="text-lg font-bold text-text-main dark:text-white">{{ t('register.req_nationality') }}</h3>
                            <p class="text-sm text-slate-600 dark:text-slate-400 mt-2">{{ t('register.req_nationality_desc') }}</p>
                          </div>
                        </div>

                        <!-- Requirement 4: Driver License -->
                        <div class="flex gap-4">
                          <div class="flex-shrink-0">
                            <div class="flex items-center justify-center h-10 w-10 rounded-full bg-primary/10">
                              <span class="material-icons text-primary">badge</span>
                            </div>
                          </div>
                          <div>
                            <h3 class="text-lg font-bold text-text-main dark:text-white">{{ t('register.req_driver_license') }}</h3>
                            <p class="text-sm text-slate-600 dark:text-slate-400 mt-2">{{ t('register.req_driver_license_desc') }}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- Footer -->
                    <div class="sticky bottom-0 bg-slate-50 dark:bg-slate-900 p-6 border-t border-border-light dark:border-slate-700 flex gap-3">
                      <button
                        @click="closeTermsModal"
                        class="flex-1 px-6 py-3 rounded-lg bg-slate-200 dark:bg-slate-700 text-text-main dark:text-white font-bold hover:bg-slate-300 dark:hover:bg-slate-600 transition"
                      >
                        {{ t('register.close_modal') }}
                      </button>
                      <button
                        @click="closeTermsModal"
                        class="flex-1 px-6 py-3 rounded-lg bg-primary text-white font-bold hover:bg-primary/90 transition"
                      >
                        {{ t('register.understand') }}
                      </button>
                    </div>
                  </div>
                </div>
              </Teleport>

              <!-- Error Message -->
              <div v-if="errorMessage" class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 text-sm text-red-600 dark:text-red-400">
                {{ errorMessage }}
              </div>

              <!-- Submit Button -->
              <div class="pt-4">
                <button
                  type="submit"
                  :disabled="isLoading"
                  class="w-full flex items-center justify-center h-12 rounded-lg bg-brand-yellow hover:bg-yellow-300 active:scale-95 transition-all duration-200 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span v-if="!isLoading" class="text-primary font-bold text-base tracking-wide">{{ t('register.continue_button') }}</span>
                  <span v-else class="text-primary font-bold text-base tracking-wide">{{ t('register.registering') }}</span>
                  <span v-if="!isLoading" class="material-icons ml-2 text-primary text-sm">arrow_forward</span>
                </button>
              </div>

              <p class="text-center text-sm text-text-muted mt-2">
                {{ t('register.existing_user') }} <NuxtLink to="/login" class="text-primary dark:text-brand-yellow font-bold hover:underline">{{ t('register.login_link') }}</NuxtLink>
              </p>
              </form>

              <!-- Security Notice -->
              <div class="mt-6 text-center">
                <p class="text-xs text-text-muted flex items-center justify-center gap-1">
                  <span class="material-icons text-sm">lock</span>
                  {{ t('register.security_info') }}
                </p>
              </div>
            </div>
          </div>

          <!-- Right Column - Reservation Summary -->
          <aside class="w-full lg:w-1/3">
            <div class="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-slate-800 p-6 shadow-sm overflow-hidden relative group">
              <h3 class="text-lg font-bold text-text-main dark:text-white mb-4 relative z-10">{{ t('register.summary') }}</h3>

              <!-- Vehicle Image -->
              <div class="aspect-video w-full bg-gray-100 rounded-lg mb-4 overflow-hidden relative">
                <img
                  :src="getVehicleImage(selectedVehicle)"
                  :alt="`${selectedVehicle?.marca} ${selectedVehicle?.modelo}`"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div class="absolute bottom-2 left-2 bg-white/90 px-3 py-1 rounded text-xs font-bold text-primary shadow-sm">
                  {{ selectedVehicle?.marca }} {{ selectedVehicle?.modelo }}
                </div>
              </div>

              <!-- Trip Details -->
              <div class="space-y-4 relative z-10">
                <div class="flex justify-between items-center border-b border-border-light dark:border-slate-700 pb-3">
                  <div class="flex items-center gap-2">
                    <span class="material-icons text-text-muted text-sm">calendar_month</span>
                    <div>
                      <p class="text-xs text-text-muted uppercase font-bold">{{ t('register.pickup_label') }}</p>
                      <p class="text-sm font-medium text-text-main dark:text-white">{{ formatDateTime(searchParams?.pickupDate, searchParams?.pickupTime) }}</p>
                    </div>
                  </div>
                </div>
                <div class="flex justify-between items-center border-b border-border-light dark:border-slate-700 pb-3">
                  <div class="flex items-center gap-2">
                    <span class="material-icons text-text-muted text-sm">event_available</span>
                    <div>
                      <p class="text-xs text-text-muted uppercase font-bold">{{ t('register.dropoff_label') }}</p>
                      <p class="text-sm font-medium text-text-main dark:text-white">{{ formatDateTime(searchParams?.dropoffDate, searchParams?.dropoffTime) }}</p>
                    </div>
                  </div>
                </div>
                <div class="flex justify-between items-center pt-2">
                  <p class="text-sm text-text-muted">{{ t('register.total_estimate') }}</p>
                  <p class="text-xl font-bold text-primary dark:text-brand-yellow">${{ selectedVehicle?.precioTotal?.toFixed(2) }}</p>
                </div>
              </div>
            </div>

            <!-- Support Info -->
            <div class="grid grid-cols-2 gap-3 mt-6">
              <div class="flex flex-col items-center justify-center p-3 rounded-lg bg-surface-light dark:bg-surface-dark border border-border-light dark:border-slate-800 text-center">
                <span class="material-icons text-primary dark:text-brand-yellow mb-1 text-xl">verified_user</span>
                <span class="text-xs font-semibold text-text-main dark:text-gray-200">{{ t('register.safe_payment') }}</span>
              </div>
              <div class="flex flex-col items-center justify-center p-3 rounded-lg bg-surface-light dark:bg-surface-dark border border-border-light dark:border-slate-800 text-center">
                <span class="material-icons text-primary dark:text-brand-yellow mb-1 text-xl">support_agent</span>
                <span class="text-xs font-semibold text-text-main dark:text-gray-200">{{ t('register.support_24') }}</span>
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
  title: 'Registro - Quitus Rent a Car',
  meta: [
    {
      name: 'description',
      content: 'Completa tu registro para finalizar la reserva'
    }
  ]
})

const { getSearchParams, getSelectedVehicle, saveRegistrationData, saveUserId, formatDateTime } = useReservation()
const { registroUsuario } = useApi()
const { t } = useLanguage()
const config = useRuntimeConfig()

// State
const searchParams = ref<any>(null)
const selectedVehicle = ref<Vehicle | null>(null)
const isLoading = ref(false)
const errorMessage = ref('')
const showTermsModal = ref(false)

const formData = ref({
  nombre: '',
  apellido: '',
  email: '',
  telefono: '',
  codigo_pais: '+1',
  numero_vuelo: '',
  aceptaTerminos: false
})

// Separate UI state for newsletter
const quieroOfertas = ref(false)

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

const openTermsModal = () => {
  showTermsModal.value = true
}

const closeTermsModal = () => {
  showTermsModal.value = false
}

const submitRegistration = async () => {
  const { success, error: showError } = useToast()
  errorMessage.value = ''

  if (!formData.value.aceptaTerminos) {
    errorMessage.value = 'Debe aceptar los términos y condiciones'
    showError('Por favor acepta los términos y condiciones')
    return
  }

  isLoading.value = true

  try {
    // Clean the data - no password needed anymore
    const cleanData: any = {
      nombre: formData.value.nombre.trim(),
      apellido: formData.value.apellido.trim(),
      email: formData.value.email.trim(),
      aceptaTerminos: formData.value.aceptaTerminos
    }

    // Add optional fields only if they have values
    if (formData.value.telefono?.trim()) {
      const telefonoCompleto = formData.value.codigo_pais + ' ' + formData.value.telefono.trim()
      cleanData.telefono = telefonoCompleto
    }
    if (formData.value.numero_vuelo?.trim()) cleanData.numero_vuelo = formData.value.numero_vuelo.trim()

    console.log('Cleaned registration data:', cleanData)
    const response = await registroUsuario(cleanData)

    if (response.id || response.user?.id) {
      const userId = response.id || response.user.id
      saveUserId(userId)
      saveRegistrationData(response)
      success(`¡Bienvenido ${formData.value.nombre}! Continuando al pago...`)
      // Wait for toast to close (default 3000ms) + small buffer
      setTimeout(() => {
        navigateTo('/pago')
      }, 3500)
    } else {
      const errorMsg = 'Error al crear la cuenta. Por favor intenta de nuevo.'
      errorMessage.value = errorMsg
      showError(errorMsg)
    }
  } catch (error: any) {
    console.error('Registration error:', error)
    const errorMsg = error.message || 'Error al registrarse. Por favor intenta de nuevo.'
    errorMessage.value = errorMsg
    showError(errorMsg)
  } finally {
    isLoading.value = false
  }
}

onMounted(async () => {
  searchParams.value = getSearchParams()
  selectedVehicle.value = getSelectedVehicle()

  if (!searchParams.value || !selectedVehicle.value) {
    await navigateTo('/')
  }
})
</script>

<template>
  <div class="fixed bottom-4 sm:bottom-8 right-4 sm:right-8 z-40">
    <!-- WhatsApp Button with Animation -->
    <button
      @click="openModal"
      :class="[
        'relative flex items-center justify-center w-14 sm:w-16 h-14 sm:h-16 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 hover:shadow-2xl active:scale-95',
        'bg-green-500 hover:bg-green-600 text-white'
      ]"
      title="Contactar por WhatsApp"
    >
      <!-- WhatsApp Icon -->
      <svg class="w-7 sm:w-8 h-7 sm:h-8" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.029 18.88c-1.161 0-2.305-.292-3.318-.844l-3.677.964.984-3.595c-.607-1.052-.927-2.246-.926-3.468.001-3.825 3.113-6.937 6.937-6.937 1.856.001 3.598.723 4.907 2.034 1.31 1.311 2.031 3.054 2.03 4.908-.001 3.825-3.113 6.938-6.937 6.938z"/>
      </svg>
      <!-- Pulsing Animation -->
      <span class="absolute inset-0 rounded-full bg-green-500 animate-pulse opacity-75"></span>
    </button>
  </div>

  <!-- Modal -->
  <Teleport to="body" v-if="isOpen">
    <!-- Backdrop -->
    <div
      class="fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity"
      @click="closeModal"
    ></div>

    <!-- Modal Content - Fully Responsive -->
    <div class="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 sm:p-0">
      <div class="bg-white dark:bg-surface-dark rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-300 w-full sm:w-96 max-h-[90vh] overflow-y-auto">
        <!-- Header -->
        <div class="bg-green-500 text-white p-4">
          <h3 class="font-bold text-lg flex items-center gap-2">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371 0-.57 0-.198 0-.52.075-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.961 1.513A9.9 9.9 0 003.05 10.68c0 5.468 4.447 9.915 9.916 9.915a9.906 9.906 0 003.594-.658l.342-.11 3.542.929-.929-3.542.11-.342a9.9 9.9 0 00.658-3.594c0-5.468-4.447-9.915-9.915-9.915zm0 18.315c-4.662 0-8.462-3.8-8.462-8.462 0-1.823.573-3.512 1.553-4.9L2.29 2.1l4.572 1.428A8.467 8.467 0 0112.051 2c4.662 0 8.462 3.8 8.462 8.462 0 4.662-3.8 8.462-8.462 8.462z"/>
            </svg>
            {{ t('whatsapp.title') }}
          </h3>
          <!-- Close button for mobile -->
          <button
            @click="closeModal"
            class="absolute top-4 right-4 sm:hidden text-white hover:text-gray-200 transition"
            title="Cerrar"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <!-- Body -->
        <div class="p-4 sm:p-6 space-y-4">
          <p class="text-sm text-slate-600 dark:text-slate-400">
            {{ t('whatsapp.message') }}
          </p>

          <form @submit.prevent="handleSubmit" class="space-y-4">
            <!-- Nombre Completo -->
            <div>
              <label class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                {{ t('whatsapp.name_label') }}
              </label>
              <input
                v-model="fullName"
                type="text"
                :placeholder="t('whatsapp.name_placeholder')"
                class="w-full px-3 sm:px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition text-sm"
                required
              />
            </div>

            <!-- Email -->
            <div>
              <label class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                {{ t('whatsapp.email_label') || 'Correo Electrónico' }}
              </label>
              <input
                v-model="email"
                type="email"
                :placeholder="t('whatsapp.email_placeholder') || 'tu@email.com'"
                class="w-full px-3 sm:px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition text-sm"
                required
              />
            </div>

            <!-- Número de WhatsApp con Código de País -->
            <div>
              <label class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                {{ t('whatsapp.phone_label') || 'Número de WhatsApp' }}
              </label>
              <div class="flex gap-2 flex-col sm:flex-row">
                <!-- Country Code Selector -->
                <select
                  v-model="countryCode"
                  class="w-full sm:w-32 px-3 sm:px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition text-sm"
                  required
                >
                  <option value="">{{ t('whatsapp.country') || 'País' }}</option>
                  <!-- América del Norte -->
                  <optgroup :label="t('whatsapp.north_america') || 'América del Norte'">
                    <option value="+1">🇺🇸 USA (+1)</option>
                    <option value="+1">🇨🇦 Canadá (+1)</option>
                    <option value="+52">🇲🇽 México (+52)</option>
                  </optgroup>
                  <!-- América Central -->
                  <optgroup :label="t('whatsapp.central_america') || 'América Central'">
                    <option value="+502">🇬🇹 Guatemala (+502)</option>
                    <option value="+503">🇸🇻 El Salvador (+503)</option>
                    <option value="+504">🇭🇳 Honduras (+504)</option>
                    <option value="+505">🇳🇮 Nicaragua (+505)</option>
                    <option value="+506">🇨🇷 Costa Rica (+506)</option>
                    <option value="+507">🇵🇦 Panamá (+507)</option>
                  </optgroup>
                  <!-- América del Sur -->
                  <optgroup :label="t('whatsapp.south_america') || 'América del Sur'">
                    <option value="+57">🇨🇴 Colombia (+57)</option>
                    <option value="+58">🇻🇪 Venezuela (+58)</option>
                    <option value="+593">🇪🇨 Ecuador (+593)</option>
                    <option value="+51">🇵🇪 Perú (+51)</option>
                    <option value="+56">🇨🇱 Chile (+56)</option>
                    <option value="+55">🇧🇷 Brasil (+55)</option>
                    <option value="+54">🇦🇷 Argentina (+54)</option>
                    <option value="+595">🇵🇾 Paraguay (+595)</option>
                    <option value="+598">🇺🇾 Uruguay (+598)</option>
                    <option value="+591">🇧🇴 Bolivia (+591)</option>
                  </optgroup>
                  <!-- Europa -->
                  <optgroup :label="t('whatsapp.europe') || 'Europa'">
                    <option value="+34">🇪🇸 España (+34)</option>
                    <option value="+33">🇫🇷 Francia (+33)</option>
                    <option value="+49">🇩🇪 Alemania (+49)</option>
                    <option value="+44">🇬🇧 Reino Unido (+44)</option>
                    <option value="+39">🇮🇹 Italia (+39)</option>
                    <option value="+31">🇳🇱 Países Bajos (+31)</option>
                    <option value="+32">🇧🇪 Bélgica (+32)</option>
                    <option value="+41">🇨🇭 Suiza (+41)</option>
                    <option value="+43">🇦🇹 Austria (+43)</option>
                    <option value="+46">🇸🇪 Suecia (+46)</option>
                    <option value="+47">🇳🇴 Noruega (+47)</option>
                    <option value="+45">🇩🇰 Dinamarca (+45)</option>
                    <option value="+48">🇵🇱 Polonia (+48)</option>
                    <option value="+36">🇭🇺 Hungría (+36)</option>
                    <option value="+40">🇷🇴 Rumania (+40)</option>
                    <option value="+353">🇮🇪 Irlanda (+353)</option>
                    <option value="+30">🇬🇷 Grecia (+30)</option>
                    <option value="+420">🇨🇿 República Checa (+420)</option>
                    <option value="+421">🇸🇰 Eslovaquia (+421)</option>
                    <option value="+385">🇭🇷 Croacia (+385)</option>
                  </optgroup>
                </select>
                <!-- Phone Number Input -->
                <input
                  v-model="phoneNumber"
                  type="tel"
                  :placeholder="t('whatsapp.phone_placeholder') || '996349123'"
                  class="w-full sm:flex-1 px-3 sm:px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition text-sm"
                  required
                />
              </div>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {{ t('whatsapp.phone_hint') || 'Ejemplo: 996349123 (sin 0 inicial ni espacios)' }}
              </p>
            </div>

            <!-- Submit Button -->
            <button
              type="submit"
              :disabled="loading || !fullName.trim() || !email.trim() || !countryCode || !phoneNumber.trim()"
              class="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white font-bold py-2 sm:py-3 rounded-lg transition flex items-center justify-center gap-2 text-sm sm:text-base"
            >
              <span v-if="loading" class="animate-spin">⟳</span>
              {{ loading ? t('whatsapp.sending') : t('whatsapp.send_button') }}
            </button>
          </form>

          <!-- Close Button - Hidden on mobile (moved to header) -->
          <button
            @click="closeModal"
            class="hidden sm:block w-full text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium py-2 transition"
          >
            {{ t('whatsapp.close') }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
const isOpen = ref(false)
const fullName = ref('')
const email = ref('')
const countryCode = ref('+593') // Ecuador por defecto
const phoneNumber = ref('')
const loading = ref(false)

const { t } = useLanguage()
const toast = useToast()

const openModal = () => {
  isOpen.value = true
  fullName.value = ''
  email.value = ''
  countryCode.value = '+593' // Ecuador por defecto
  phoneNumber.value = ''
}

const closeModal = () => {
  isOpen.value = false
  fullName.value = ''
  email.value = ''
  countryCode.value = '+593'
  phoneNumber.value = ''
}

const validateEmail = (emailStr: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(emailStr)
}

const validatePhone = (phone: string): boolean => {
  // Validar que sea un número válido (solo dígitos, sin espacios)
  // Acepta números de 7 a 15 dígitos (varía según el país)
  return /^\d{7,15}$/.test(phone)
}

const handleSubmit = async () => {
  // Validaciones
  if (!fullName.value.trim()) {
    toast.error(t('whatsapp.error_name_required') || 'Por favor ingresa tu nombre')
    return
  }

  if (!email.value.trim()) {
    toast.error(t('whatsapp.error_email_required') || 'Por favor ingresa tu correo electrónico')
    return
  }

  if (!validateEmail(email.value)) {
    toast.error(t('whatsapp.error_email_invalid') || 'Por favor ingresa un correo válido')
    return
  }

  if (!countryCode.value) {
    toast.error(t('whatsapp.error_country_required') || 'Por favor selecciona tu país')
    return
  }

  if (!phoneNumber.value.trim()) {
    toast.error(t('whatsapp.error_phone_required') || 'Por favor ingresa tu número de WhatsApp')
    return
  }

  if (!validatePhone(phoneNumber.value)) {
    toast.error(t('whatsapp.error_phone_invalid') || 'Por favor ingresa un número válido (7-15 dígitos sin espacios)')
    return
  }

  loading.value = true
  try {
    // Combinar código de país con número (sin el +)
    const fullPhoneNumber = `${countryCode.value.slice(1)}${phoneNumber.value}`

    // Step 1: Registrar en Strapi PRIMERO
    const response = await $fetch('/api/contactos', {
      method: 'POST',
      body: {
        // Campos requeridos por el schema
        nombre: fullName.value,
        email: email.value,
        mensaje: `Contacto vía WhatsApp Widget - ${fullName.value}`,

        // Campos específicos de WhatsApp
        nombre_completo: fullName.value,
        numero_whatsapp: fullPhoneNumber, // Incluye código de país
        whatsapp: true, // Campo booleano para marcar que es contacto WhatsApp
        fecha_creacion: new Date().toISOString(),
        asunto: 'Consulta General',
        aceptaPrivacidad: true
      }
    })

    // Step 2: Verificar que la respuesta fue exitosa
    if (!response || !response.data) {
      throw new Error('No response from server')
    }

    // Step 3: Mostrar mensaje de éxito
    toast.success(t('whatsapp.success') || 'Contacto guardado exitosamente')

    // Step 4: Abrir WhatsApp DESPUÉS de guardar
    // Enviar al número de WhatsApp de Quitus con la información del usuario
    const companyPhoneNumber = '0995367987'
    const message = `Hola, me llamo ${fullName.value}\n\nCorreo: ${email.value}\nTeléfono: ${phoneNumber.value}\n\nQuisiera obtener más información sobre la renta de sus vehiculos.`
    const whatsappUrl = `https://wa.me/593${companyPhoneNumber.slice(1)}?text=${encodeURIComponent(message)}`

    window.open(whatsappUrl, '_blank')

    // Step 5: Cerrar modal
    closeModal()
  } catch (error) {
    console.error('Error al registrar contacto:', error)
    const errorMessage = error instanceof Error ? error.message : 'Error desconocido'
    toast.error(t('whatsapp.error') || `Error: ${errorMessage}`)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div>
    <!-- Header -->
    <div class="bg-primary dark:bg-slate-900 py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-4xl font-bold text-white mb-4">{{ t('contact.title') }}</h1>
        <p class="text-xl text-slate-200">{{ t('contact.subtitle') }}</p>
      </div>
    </div>

    <!-- Contact Section -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
        <!-- Contact Info -->
        <div class="lg:col-span-1">
          <div class="space-y-8">
            <!-- Email -->
            <div class="flex gap-4">
              <div class="flex-shrink-0">
                <div class="flex items-center justify-center h-12 w-12 rounded-md bg-brand-yellow text-primary">
                  <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 class="text-lg font-bold text-primary dark:text-white">Email</h3>
                <p class="text-slate-600 dark:text-slate-400">info@alquilerautosquitoecuador.com</p>
               
              </div>
            </div>

            <!-- Phone -->
            <div class="flex gap-4">
              <div class="flex-shrink-0">
                <div class="flex items-center justify-center h-12 w-12 rounded-md bg-brand-yellow text-primary">
                  <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 class="text-lg font-bold text-primary dark:text-white">{{ t('contact.phone') }}</h3>
                <p class="text-slate-600 dark:text-slate-400">+593-6041021</p>
                <p class="text-slate-600 dark:text-slate-400">+5939-95367987</p>
              </div>
            </div>

            <!-- Location -->
            <div class="flex gap-4">
              <div class="flex-shrink-0">
                <div class="flex items-center justify-center h-12 w-12 rounded-md bg-brand-yellow text-primary">
                  <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 class="text-lg font-bold text-primary dark:text-white">{{ t('contact.location') }}</h3>
                <p class="text-slate-600 dark:text-slate-400">Quito, Ecuador</p>
                <p class="text-slate-600 dark:text-slate-400">Amazonas N49-179 y Juan Holguín, frente al parque Bicentenario</p>
              </div>
            </div>

            <!-- Hours -->
            <div class="flex gap-4">
              <div class="flex-shrink-0">
                <div class="flex items-center justify-center h-12 w-12 rounded-md bg-brand-yellow text-primary">
                  <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 2m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 class="text-lg font-bold text-primary dark:text-white">{{ t('contact.hours') }}</h3>
                <p class="text-slate-600 dark:text-slate-400">Lun - Vie: 08:00 - 18:00</p>
                <p class="text-slate-600 dark:text-slate-400">Sab: 09:00 - 14:00</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="lg:col-span-2">
          <div class="bg-surface-light dark:bg-surface-dark rounded-xl p-8 shadow-lg">
            <!-- Success Message -->
            <div v-if="success" class="mb-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-200 px-4 py-3 rounded-lg text-sm">
              {{ t('contact.success_message') }}
            </div>

            <!-- Error Message -->
            <div v-if="error" class="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-200 px-4 py-3 rounded-lg text-sm">
              {{ error }}
            </div>

            <form @submit.prevent="handleSubmit" class="space-y-6">
              <!-- Name and Email -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2" for="nombre">
                    {{ t('contact.name_label') }}
                  </label>
                  <input
                    v-model="formData.nombre"
                    class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium"
                    id="nombre"
                    :placeholder="t('contact.name_placeholder')"
                    required
                    type="text"
                  />
                </div>
                <div>
                  <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2" for="email">
                    {{ t('contact.email_label') }}
                  </label>
                  <input
                    v-model="formData.email"
                    class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium"
                    id="email"
                    :placeholder="t('contact.email_placeholder')"
                    required
                    type="email"
                  />
                </div>
              </div>

              <!-- Phone -->
              <div>
                <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2" for="telefono">
                  {{ t('contact.phone_label') }}
                </label>
                <input
                  v-model="formData.telefono"
                  class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium"
                  id="telefono"
                  :placeholder="t('contact.phone_placeholder')"
                  type="tel"
                />
              </div>

              <!-- Subject -->
              <div>
                <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2" for="asunto">
                  {{ t('contact.subject_label') }}
                </label>
                <select
                  v-model="formData.asunto"
                  class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium"
                  id="asunto"
                  required
                >
                  <option value="">{{ t('contact.subject_placeholder') }}</option>
                  <option value="Consulta General">{{ currentLanguage === 'es' ? 'Consulta General' : t('contact.subject_general') }}</option>
                  <option value="Problemas con Reserva">{{ currentLanguage === 'es' ? 'Problemas con Reserva' : t('contact.subject_booking') }}</option>
                  <option value="Soporte Técnico">{{ currentLanguage === 'es' ? 'Soporte Técnico' : t('contact.subject_support') }}</option>
                  <option value="Sugerencias">{{ currentLanguage === 'es' ? 'Sugerencias' : t('contact.subject_suggestions') }}</option>
                  <option value="Reclamo">{{ currentLanguage === 'es' ? 'Reclamo' : t('contact.subject_complaint') }}</option>
                  <option value="Asociación Empresarial">{{ currentLanguage === 'es' ? 'Asociación Empresarial' : t('contact.subject_partnership') }}</option>
                </select>
              </div>

              <!-- Message -->
              <div>
                <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2" for="mensaje">
                  {{ t('contact.message_label') }}
                </label>
                <textarea
                  v-model="formData.mensaje"
                  class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium h-32 resize-none"
                  id="mensaje"
                  :placeholder="t('contact.message_placeholder')"
                  required
                ></textarea>
              </div>

              <!-- Terms -->
              <div class="flex items-start gap-2">
                <input v-model="formData.aceptaPrivacidad" id="privacidad" type="checkbox" class="rounded mt-1" required />
                <label class="text-sm text-slate-700 dark:text-slate-300" for="privacidad">
                  {{ t('contact.privacy_accept') }}
                  <a href="#" class="text-brand-yellow font-bold hover:underline">{{ t('contact.privacy_policy') }}</a>
                </label>
              </div>

              <!-- Submit Button -->
              <button
                :disabled="loading"
                class="w-full bg-brand-yellow hover:bg-yellow-300 disabled:bg-yellow-200 text-primary px-6 py-3 rounded-lg font-bold transition shadow-md hover:shadow-lg disabled:cursor-not-allowed"
                type="submit"
              >
                <span v-if="loading" class="flex items-center justify-center gap-2">
                  <svg class="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  {{ t('contact.sending') }}
                </span>
                <span v-else>{{ t('contact.submit_button') }}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default'
})

useHead({
  title: 'Contactanos - Quitus Rent a Car'
})

const { currentLanguage, t } = useLanguage()
const { crearContacto } = useApi()
const { success: showSuccess, error: showError } = useToast()
const loading = ref(false)
const error = ref('')
const success = ref(false)

const formData = ref({
  nombre: '',
  email: '',
  telefono: '',
  asunto: '',
  mensaje: '',
  aceptaPrivacidad: false,
  tipoLead: 'formulario',
  whatsapp: false
})

const handleSubmit = async () => {
  error.value = ''

  // Validar que la privacidad fue aceptada
  if (!formData.value.aceptaPrivacidad) {
    error.value = currentLanguage.value === 'es'
      ? 'Debes aceptar la política de privacidad'
      : 'You must accept the privacy policy'
    showError(error.value)
    return
  }

  loading.value = true

  try {
    // Preparar datos para enviar a Strapi
    const dataToSend = {
      nombre: formData.value.nombre,
      email: formData.value.email,
      telefono: formData.value.telefono || null,
      asunto: formData.value.asunto,
      mensaje: formData.value.mensaje,
      tipoLead: 'formulario',
      whatsapp: false
    }

    console.log('Enviando contacto:', dataToSend)

    // Enviar a Strapi
    await crearContacto(dataToSend)

    success.value = true
    showSuccess(currentLanguage.value === 'es'
      ? '¡Mensaje enviado exitosamente! Te contactaremos pronto.'
      : 'Message sent successfully! We will contact you soon.')

    // Limpiar formulario
    formData.value = {
      nombre: '',
      email: '',
      telefono: '',
      asunto: '',
      mensaje: '',
      aceptaPrivacidad: false,
      tipoLead: 'formulario',
      whatsapp: false
    }

    setTimeout(() => {
      success.value = false
    }, 5000)
  } catch (err: any) {
    console.error('Error al enviar contacto:', err)
    error.value = err.message || (currentLanguage.value === 'es'
      ? 'Error al enviar el mensaje. Por favor, intenta de nuevo.'
      : 'Error sending message. Please try again.')
    showError(error.value)
  } finally {
    loading.value = false
  }
}
</script>

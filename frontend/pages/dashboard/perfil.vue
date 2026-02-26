<template>
  <div class="min-h-screen bg-background-light dark:bg-background-dark">
    <!-- Header -->
    <div class="bg-primary dark:bg-slate-900 text-white p-6">
      <div class="max-w-7xl mx-auto">
        <h1 class="text-3xl font-bold">Mi Perfil</h1>
        <p class="text-slate-300">Gestiona tu información personal</p>
      </div>
    </div>

    <!-- Content -->
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Tabs -->
      <div class="flex gap-4 mb-8 border-b border-slate-200 dark:border-slate-700">
        <button
          v-for="tab in tabs"
          :key="tab"
          @click="activeTab = tab"
          :class="[
            'px-6 py-3 font-semibold transition border-b-2',
            activeTab === tab
              ? 'border-brand-yellow text-primary dark:text-brand-yellow'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-primary'
          ]"
        >
          {{ tab }}
        </button>
      </div>

      <!-- Info Personal Tab -->
      <div v-if="activeTab === 'Información'" class="space-y-6">
        <!-- Success Message -->
        <div v-if="success" class="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-200 px-4 py-3 rounded-lg text-sm">
          ¡Cambios guardados exitosamente!
        </div>

        <div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg p-8">
          <h2 class="text-2xl font-bold text-primary dark:text-white mb-6">Datos Personales</h2>

          <form @submit.prevent="guardarPerfil" class="space-y-6">
            <!-- Nombre y Apellido -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Nombre</label>
                <input
                  v-model="perfil.nombre"
                  class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium"
                  type="text"
                />
              </div>
              <div>
                <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Apellido</label>
                <input
                  v-model="perfil.apellido"
                  class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium"
                  type="text"
                />
              </div>
            </div>

            <!-- Email y Teléfono -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Email</label>
                <input
                  v-model="perfil.email"
                  class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium"
                  type="email"
                />
              </div>
              <div>
                <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Teléfono</label>
                <input
                  v-model="perfil.telefono"
                  class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium"
                  type="tel"
                />
              </div>
            </div>

            <!-- Documento -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Tipo de Documento</label>
                <input
                  v-model="perfil.tipo_documento"
                  disabled
                  class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm px-4 py-3 font-medium opacity-50"
                  type="text"
                />
              </div>
              <div>
                <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Número de Documento</label>
                <input
                  v-model="perfil.numero_documento"
                  disabled
                  class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm px-4 py-3 font-medium opacity-50"
                  type="text"
                />
              </div>
            </div>

            <!-- Dirección -->
            <div>
              <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Dirección</label>
              <input
                v-model="perfil.direccion"
                class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium"
                type="text"
              />
            </div>

            <!-- Ciudad y País -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Ciudad</label>
                <input
                  v-model="perfil.ciudad"
                  class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium"
                  type="text"
                />
              </div>
              <div>
                <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">País</label>
                <input
                  v-model="perfil.pais"
                  class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium"
                  type="text"
                />
              </div>
            </div>

            <!-- Licencia -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Número de Licencia</label>
                <input
                  v-model="perfil.numero_licencia"
                  class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium"
                  type="text"
                />
              </div>
              <div>
                <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Vigencia de Licencia</label>
                <input
                  v-model="perfil.vigencia_licencia"
                  class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium"
                  type="date"
                />
              </div>
            </div>

            <button
              type="submit"
              class="w-full bg-brand-yellow hover:bg-yellow-300 text-primary px-6 py-3 rounded-lg font-bold transition shadow-md hover:shadow-lg"
            >
              Guardar Cambios
            </button>
          </form>
        </div>
      </div>

      <!-- Contraseña Tab -->
      <div v-if="activeTab === 'Contraseña'" class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg p-8">
        <h2 class="text-2xl font-bold text-primary dark:text-white mb-6">Cambiar Contraseña</h2>

        <form @submit.prevent="cambiarContrasena" class="space-y-6 max-w-md">
          <div>
            <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Contraseña Actual</label>
            <input
              v-model="cambioPassword.actual"
              class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium"
              type="password"
            />
          </div>

          <div>
            <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Nueva Contraseña</label>
            <input
              v-model="cambioPassword.nueva"
              class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium"
              type="password"
            />
          </div>

          <div>
            <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Confirmar Contraseña</label>
            <input
              v-model="cambioPassword.confirmar"
              class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium"
              type="password"
            />
          </div>

          <button
            type="submit"
            class="w-full bg-brand-yellow hover:bg-yellow-300 text-primary px-6 py-3 rounded-lg font-bold transition shadow-md hover:shadow-lg"
          >
            Cambiar Contraseña
          </button>
        </form>
      </div>

      <!-- Seguridad Tab -->
      <div v-if="activeTab === 'Seguridad'" class="space-y-6">
        <div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg p-8">
          <h2 class="text-2xl font-bold text-primary dark:text-white mb-6">Sesiones Activas</h2>
          <div class="space-y-4">
            <div class="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
              <div>
                <p class="font-semibold text-slate-900 dark:text-white">Sesión Actual</p>
                <p class="text-sm text-slate-600 dark:text-slate-400">Chrome en macOS</p>
              </div>
              <span class="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 px-3 py-1 rounded-full text-xs font-bold">
                Activa
              </span>
            </div>
          </div>
        </div>

        <div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg p-8">
          <h2 class="text-2xl font-bold text-primary dark:text-white mb-6">Zona de Peligro</h2>
          <button
            @click="eliminarCuenta"
            class="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-bold transition"
          >
            Eliminar Mi Cuenta
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default',
  middleware: 'auth'
})

useHead({
  title: 'Mi Perfil - Quitus'
})

const activeTab = ref('Información')
const success = ref(false)
const tabs = ['Información', 'Contraseña', 'Seguridad']

const perfil = ref({
  nombre: 'Juan',
  apellido: 'Pérez',
  email: 'juan@example.com',
  telefono: '+593 9 99999999',
  tipo_documento: 'Cédula',
  numero_documento: '1234567890',
  direccion: 'Calle Principal 123',
  ciudad: 'Quito',
  pais: 'Ecuador',
  numero_licencia: 'E1234567',
  vigencia_licencia: '2025-12-31'
})

const cambioPassword = ref({
  actual: '',
  nueva: '',
  confirmar: ''
})

const guardarPerfil = () => {
  success.value = true
  setTimeout(() => {
    success.value = false
  }, 3000)
}

const cambiarContrasena = () => {
  if (cambioPassword.value.nueva !== cambioPassword.value.confirmar) {
    alert('Las contraseñas no coinciden')
    return
  }
  success.value = true
  cambioPassword.value = {
    actual: '',
    nueva: '',
    confirmar: ''
  }
  setTimeout(() => {
    success.value = false
  }, 3000)
}

const eliminarCuenta = () => {
  if (confirm('¿Estás seguro? Esta acción no se puede deshacer.')) {
    navigateTo('/login')
  }
}
</script>

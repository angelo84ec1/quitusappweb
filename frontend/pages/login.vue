<template>
  <div class="bg-white font-display text-brand-blue antialiased min-h-screen flex flex-col overflow-hidden">


    <!-- Main Content -->
    <main class="flex flex-1 w-full h-full overflow-hidden">
      <!-- Left Side - Hidden on mobile -->
      <div class="hidden lg:flex lg:w-1/2 relative bg-brand-blue overflow-hidden">
        <img alt="A clean modern car driving along a coastal highway with scenic ocean views" class="absolute inset-0 h-full w-full object-cover opacity-90" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuF2bv5D3DeuSwizKWfr1Wv5vXVJxmZWhw0e8-7h1Ma9rRCT7ebhqY8Up3EHqs7cMV26GPltPFLKEscU4Vy4AY25uepxnp_vqnwkzCUukm1yMs6hphJ9w2pNkO1D5rXhqwZ_m203IKqXKeJfwwKE3CE3t4uqto6xYQTTrh2Z5aXQuRj4FjhF57leUFDj6ERZI5t31giK4NENAln2nx-6qe5mxoH9SdsLDGvJv_t-1gbbqOhXO2AfFnqHr5rntrS4zIieMImVpXvXbb" />
        <div class="absolute inset-0 bg-gradient-to-t from-brand-blue/95 via-brand-blue/20 to-transparent"></div>
        <div class="relative z-10 p-16 mt-auto text-white max-w-xl flex flex-col justify-end h-full pb-24">
          <div class="inline-flex w-fit items-center gap-2 px-3 py-1 rounded-full bg-brand-yellow/20 backdrop-blur-md border border-brand-yellow/30 text-brand-yellow text-xs font-bold mb-6">
            <span class="material-icons text-sm">verified</span>
            <span>Reserva Segura</span>
          </div>
          <h3 class="text-5xl font-extrabold mb-6 leading-tight tracking-tight">Explora el mundo sin límites</h3>
          <p class="text-xl text-gray-200 font-medium leading-relaxed">Únete a Quitus y accede a la flota más moderna y segura del mercado con beneficios exclusivos para miembros.</p>
        </div>
      </div>

      <!-- Right Side - Form -->
      <div class="flex flex-1 flex-col justify-center items-center p-8 sm:p-12 lg:p-24 bg-white relative w-full lg:w-1/2 overflow-hidden">
        <div class="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none"></div>
        <div class="w-full max-w-md relative z-10">
          <!-- Form Header -->
          <div class="mb-10 text-left">
            <h1 class="text-brand-blue text-4xl font-black leading-tight tracking-tight mb-3">Bienvenido de nuevo</h1>
            <p class="text-[#6b6b55] text-lg font-medium">Ingresa tus datos para continuar tu viaje.</p>
          </div>

          <!-- Error Messages -->
          <div v-if="error" class="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
            {{ error }}
          </div>

          <!-- Form -->
          <form @submit.prevent="handleLogin" class="flex flex-col gap-6">
            <!-- Email -->
            <div class="space-y-2">
              <label class="text-brand-blue text-sm font-bold leading-normal ml-1" for="email">Correo electrónico</label>
              <div class="relative group">
                <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-brand-blue transition-colors">
                  <span class="material-icons text-[22px]">mail</span>
                </div>
                <input
                  v-model="formData.email"
                  class="form-input block w-full rounded-xl border border-[#e7e7da] bg-background-light py-4 pl-12 pr-4 text-brand-blue placeholder-[#8d8d5e] focus:border-brand-yellow focus:ring-4 focus:ring-brand-yellow/20 transition-all font-medium text-base"
                  id="email"
                  placeholder="hola@quitus.com"
                  type="email"
                  required
                />
              </div>
            </div>

            <!-- Password -->
            <div class="space-y-2">
              <label class="text-brand-blue text-sm font-bold leading-normal ml-1" for="password">Contraseña</label>
              <div class="relative group">
                <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-brand-blue transition-colors">
                  <span class="material-icons text-[22px]">lock</span>
                </div>
                <input
                  v-model="formData.password"
                  class="form-input block w-full rounded-xl border border-[#e7e7da] bg-background-light py-4 pl-12 pr-12 text-brand-blue placeholder-[#8d8d5e] focus:border-brand-yellow focus:ring-4 focus:ring-brand-yellow/20 transition-all font-medium text-base"
                  id="password"
                  placeholder="••••••••"
                  type="password"
                  required
                  @click="showPassword = !showPassword"
                />
                <button
                  class="absolute inset-y-0 right-0 pr-4 flex items-center text-[#8d8d5e] hover:text-brand-blue transition-colors focus:outline-none"
                  type="button"
                  @click="showPassword = !showPassword"
                >
                  <span class="material-icons text-[22px]">{{ showPassword ? 'visibility' : 'visibility_off' }}</span>
                </button>
              </div>
            </div>

            <!-- Forgot Password -->
            <div class="flex justify-end">
              <NuxtLink to="#" class="text-sm font-bold text-brand-blue/80 hover:text-brand-blue hover:underline decoration-brand-yellow decoration-2 underline-offset-4 transition-all">
                ¿Olvidaste tu contraseña?
              </NuxtLink>
            </div>

            <!-- Submit Button -->
            <button
              :disabled="loading"
              class="group relative flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 bg-brand-yellow text-brand-blue text-lg font-bold leading-normal tracking-[0.015em] transition-all hover:shadow-lg hover:shadow-brand-yellow/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
              type="submit"
            >
              <span class="relative z-10 flex items-center gap-2">
                {{ loading ? 'Iniciando sesión...' : 'Iniciar Sesión' }}
                <span class="material-icons text-xl transition-transform group-hover:translate-x-1">arrow_forward</span>
              </span>
              <div class="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
          </form>

          <!-- Sign Up Link -->
          <div class="mt-8 text-center">
            <p class="text-[#6b6b55] text-sm font-medium">
              ¿Primera vez en Quitus?
              <NuxtLink to="/registro" class="text-brand-blue font-bold hover:text-brand-yellow transition-colors">Crea una cuenta gratis</NuxtLink>
            </p>
          </div>

          <!-- Support Link -->
          <div class="mt-8 pt-6 border-t border-[#e7e7da]/50 text-center">
            <a class="inline-flex items-center gap-2 text-xs font-semibold text-[#8d8d5e] hover:text-brand-blue transition-colors" href="#soporte">
              <span class="material-icons text-sm">support_agent</span>
              ¿Necesitas ayuda? Contacta soporte
            </a>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'none'
})

const { t } = useLanguage()

useHead({
  title: 'Iniciar Sesión - Quitus Rent a Car',
  meta: [
    {
      name: 'description',
      content: 'Inicia sesión en tu cuenta de Quitus Rent a Car y accede a nuestros servicios'
    }
  ]
})

const loading = ref(false)
const error = ref('')
const showPassword = ref(false)

const formData = ref({
  email: '',
  password: ''
})

const config = useRuntimeConfig()
const { success, error: showError } = useToast()

const handleLogin = async () => {
  error.value = ''
  loading.value = true

  try {
    if (!formData.value.email || !formData.value.password) {
      error.value = 'Por favor completa todos los campos'
      showError('Completa email y contraseña')
      return
    }

    // Usar el nuevo endpoint de login que verifica contraseña con bcrypt en el servidor
    const loginUrl = `${config.public.apiBase}/api/usuario/login`
    console.log('Logging in at:', loginUrl)

    const response = await fetch(loginUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: formData.value.email,
        password: formData.value.password
      })
    })

    const data = await response.json()
    console.log('Login API Response:', data)

    if (!response.ok) {
      const errorMsg = data.error || 'Credenciales inválidas. Por favor intenta de nuevo.'
      error.value = errorMsg
      showError(errorMsg)
      return
    }

    const usuario = data
    console.log('Usuario autenticado:', usuario)

    // Guardar datos del usuario en localStorage (usar JWT real desde Strapi)
    if (!usuario.jwt) {
      throw new Error('No se recibió token de autenticación del servidor')
    }

    localStorage.setItem('auth_token', usuario.jwt)
    localStorage.setItem('user_id', usuario.id.toString())
    localStorage.setItem('user_email', usuario.email)
    localStorage.setItem('user_name', usuario.nombre)
    localStorage.setItem('user_role', 'super_admin')

    success(`¡Bienvenido ${usuario.nombre}!`)
    console.log('Login exitoso - Admin:', usuario)

    // Redirigir a dashboard después de cerrar el toast
    setTimeout(() => {
      navigateTo('/admin')
    }, 1500)
  } catch (err: any) {
    console.error('Login error:', err)
    error.value = 'Error al iniciar sesión. Por favor, intenta de nuevo.'
    showError('Error al conectar con el servidor')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.material-icons {
  font-family: 'Material Icons';
  font-weight: normal;
  font-style: normal;
  font-size: 24px;
  display: inline-block;
  line-height: 1;
  text-transform: none;
  letter-spacing: normal;
  word-wrap: normal;
  white-space: nowrap;
  direction: ltr;
}
</style>

export default defineNuxtRouteMiddleware((to, from) => {
  if (process.client) {
    const token = localStorage.getItem('auth_token')

    if (!token) {
      // Redirigir a login si no hay token
      return navigateTo('/login')
    }

    // Aquí se podría validar el token con la API
    // por ahora solo verificamos su existencia
  }
})

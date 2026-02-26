<template>
  <footer class="bg-primary dark:bg-slate-900 text-white mt-20 pt-16 pb-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Main Footer Content -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <!-- Company Info -->
        <div class="col-span-1 md:col-span-1">
          <div class="mb-4">
            <img alt="Quitus Rent a Car Logo" class="h-12 w-auto" src="/logo-quitus.png" />
          </div>
          <p class="text-slate-300 text-sm mb-4">
            {{ currentLanguage === 'es' ? 'La mejor plataforma para rentar vehículos en Ecuador con seguridad, transparencia y precios competitivos.' : 'The best platform to rent vehicles in Ecuador with security, transparency and competitive prices.' }}
          </p>
          <div class="flex gap-4 mt-4">
            <a href="#" class="text-slate-300 hover:text-brand-yellow transition">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a href="#" class="text-slate-300 hover:text-brand-yellow transition">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7s1.1 5-5 8.5" />
              </svg>
            </a>
            <a href="#" class="text-slate-300 hover:text-brand-yellow transition">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" stroke-width="2" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" fill="none" stroke="currentColor" stroke-width="2" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
              </svg>
            </a>
            <a href="#" class="text-slate-300 hover:text-brand-yellow transition">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM9 17H7v-7h2v7zm-1-8a1 1 0 110-2 1 1 0 010 2zm8 8h-2v-4c0-1-1-2-2-2s-2 1-2 2v4h-2v-7h2v1c1-1 3-1 4 0 1 2 1 4 1 5v2z" />
              </svg>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="col-span-1">
          <h3 class="text-lg font-bold mb-4 text-brand-yellow">{{ currentLanguage === 'es' ? 'Enlaces Rápidos' : 'Quick Links' }}</h3>
          <ul class="space-y-2">
            <li>
              <NuxtLink to="/vehiculos" class="text-slate-300 hover:text-brand-yellow transition">
                {{ currentLanguage === 'es' ? 'Nuestros Vehículos' : 'Our Vehicles' }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/ofertas" class="text-slate-300 hover:text-brand-yellow transition">
                {{ currentLanguage === 'es' ? 'Ofertas Especiales' : 'Special Offers' }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/blog" class="text-slate-300 hover:text-brand-yellow transition">
                {{ currentLanguage === 'es' ? 'Blog' : 'Blog' }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/contacto" class="text-slate-300 hover:text-brand-yellow transition">
                {{ currentLanguage === 'es' ? 'Contactanos' : 'Contact Us' }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/nosotros" class="text-slate-300 hover:text-brand-yellow transition">
                {{ currentLanguage === 'es' ? 'Sobre Nosotros' : 'About Us' }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Support -->
        <div class="col-span-1">
          <h3 class="text-lg font-bold mb-4 text-brand-yellow">{{ currentLanguage === 'es' ? 'Soporte' : 'Support' }}</h3>
          <ul class="space-y-2">
            <li>
              <a href="#" class="text-slate-300 hover:text-brand-yellow transition">
                {{ currentLanguage === 'es' ? 'Preguntas Frecuentes' : 'Frequently Asked Questions' }}
              </a>
            </li>
            <li>
              <a href="#" class="text-slate-300 hover:text-brand-yellow transition">
                {{ currentLanguage === 'es' ? 'Términos y Condiciones' : 'Terms and Conditions' }}
              </a>
            </li>
            <li>
              <a href="#" class="text-slate-300 hover:text-brand-yellow transition">
                {{ currentLanguage === 'es' ? 'Política de Privacidad' : 'Privacy Policy' }}
              </a>
            </li>
            <li>
              <a href="#" class="text-slate-300 hover:text-brand-yellow transition">
                {{ currentLanguage === 'es' ? 'Centro de Ayuda' : 'Help Center' }}
              </a>
            </li>
            <li>
              <a href="#" class="text-slate-300 hover:text-brand-yellow transition">
                {{ currentLanguage === 'es' ? 'Servicio al Cliente' : 'Customer Service' }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div class="col-span-1">
          <h3 class="text-lg font-bold mb-4 text-brand-yellow">{{ currentLanguage === 'es' ? 'Contacto' : 'Contact' }}</h3>
          <div class="space-y-3">
            <div class="flex items-start gap-2">
              <svg class="w-5 h-5 text-brand-yellow mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" />
              </svg>
              <p class="text-slate-300 text-sm">{{ currentLanguage === 'es' ? 'Amazonas N49-179 y Juan Holguín, frente al parque Bicentenario, Quito - Ecuador' : 'Amazonas N49-179 and Juan Holguín, across from Bicentennial Park, Quito - Ecuador' }}</p>
            </div>
            <div class="flex items-start gap-2">
              <svg class="w-5 h-5 text-brand-yellow mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.55 1.694 2.573 3.851 4.05 5.147l.998-1.293a1 1 0 011.372-.04l3.454 3.454a1 1 0 01-1.414 1.414L9.37 9.957l-.998 1.293a1 1 0 01-1.372.04C5.859 9.928 3.5 7.5 2.89 5.924l1.548-.773a1 1 0 01.06-1.06L4.7 3.836A1 1 0 014.152 3H3a1 1 0 01-1-1z" />
              </svg>
              <p class="text-slate-300 text-sm">+593-6041021</p>
            </div>
            <div class="flex items-start gap-2">
              <svg class="w-5 h-5 text-brand-yellow mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              <p class="text-slate-300 text-sm">info@alquilerautosquitoecuador.com</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Divider -->
      <div class="border-t border-slate-700 pt-8">
       

        <!-- Bottom Footer -->
        <div class="flex flex-col md:flex-row justify-between items-center">
          <p class="text-slate-400 text-sm">
            {{ currentLanguage === 'es' ? '© 2026 Quitus Rent a Car. Todos los derechos reservados.' : '© 2026 Quitus Rent a Car. All rights reserved.' }}
          </p>
          <p class="text-slate-400 text-sm mt-4 md:mt-0">
            {{ currentLanguage === 'es' ? 'Hecho con ❤️ para un mejor servicio de renta de autos para ti' : 'Made with ❤️ for better car rental service for you' }}
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { currentLanguage, t } = useLanguage()

const newsletter = ref('')

const subscribeNewsletter = async () => {
  if (!newsletter.value) return

  try {
    // Aquí se implementaría la lógica de suscripción
    console.log('Suscrito:', newsletter.value)
    newsletter.value = ''
    // Mostrar mensaje de éxito
  } catch (error) {
    console.error('Error al suscribir:', error)
  }
}
</script>

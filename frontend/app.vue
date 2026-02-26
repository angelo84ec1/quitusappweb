<template>
  <div class="min-h-screen flex flex-col bg-background-light dark:bg-background-dark transition-colors duration-300">
    <AppHeader />
    <main class="flex-grow flex flex-col">
      <NuxtPage />
    </main>
    <AppFooter />

    <!-- WhatsApp Widget -->
    <WhatsAppWidget />

    <!-- Toast Container -->
    <div class="fixed top-4 right-4 z-50 space-y-2">
      <transition-group name="toast" tag="div">
        <div
          v-for="toast in toasts"
          :key="toast.id"
          :class="{
            'bg-green-500 text-white': toast.type === 'success',
            'bg-red-500 text-white': toast.type === 'error',
            'bg-blue-500 text-white': toast.type === 'info',
            'bg-gray-800 text-white': toast.type === 'loading'
          }"
          class="px-4 py-3 rounded-lg shadow-lg max-w-sm animate-slideIn"
        >
          {{ toast.message }}
        </div>
      </transition-group>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { setGlobalToast } from '~/composables/useToast'

// Global toast state
const toasts = ref<any[]>([])

// Toast functions
const addToast = (message: string, type: 'success' | 'error' | 'info' | 'loading' = 'info', duration = 3000) => {
  const id = Date.now()
  const toast = { id, message, type }
  toasts.value.push(toast)

  if (duration > 0 && type !== 'loading') {
    setTimeout(() => {
      toasts.value = toasts.value.filter(t => t.id !== id)
    }, duration)
  }

  return id
}

// Create toast object
const toastObj = {
  success: (msg: string, duration?: number) => addToast(msg, 'success', duration),
  error: (msg: string, duration?: number) => addToast(msg, 'error', duration),
  info: (msg: string, duration?: number) => addToast(msg, 'info', duration),
  loading: (msg: string) => addToast(msg, 'loading', 0),
  remove: (id: number) => {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }
}

// Set global toast for composable access
setGlobalToast(toastObj)

// Add JSON-LD Schema
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://www.alquilerautosquitoecuador.com/#website',
      url: 'https://www.alquilerautosquitoecuador.com/',
      name: 'Quitus Rent A Car',
      description: 'Alquiler Autos Quito Ecuador',
      potentialAction: [
        {
          '@type': 'SearchAction',
          target: 'https://www.alquilerautosquitoecuador.com/?s={search_term_string}',
          'query-input': 'required name=search_term_string'
        }
      ],
      inLanguage: 'es'
    },
    {
      '@type': 'LocalBusiness',
      '@id': 'https://www.alquilerautosquitoecuador.com/#business',
      name: 'Quitus Rent A Car',
      description: 'Servicio de alquiler y renta de autos en Quito, Ecuador',
      url: 'https://www.alquilerautosquitoecuador.com/',
      telephone: ['0995367987', '026010234'],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Quito',
        addressRegion: 'Pichincha',
        addressCountry: 'EC'
      },
      priceRange: '$$',
      servesCuisine: 'Car Rental'
    },
    {
      '@type': 'ImageObject',
      '@id': 'https://www.alquilerautosquitoecuador.com/#primaryimage',
      inLanguage: 'es',
      url: 'https://www.alquilerautosquitoecuador.com/wp-content/uploads/2023/06/scross_suzuki_2023_quitus.png',
      contentUrl: 'https://www.alquilerautosquitoecuador.com/wp-content/uploads/2023/06/scross_suzuki_2023_quitus.png',
      width: 1200,
      height: 1200
    },
    {
      '@type': 'WebPage',
      '@id': 'https://www.alquilerautosquitoecuador.com/#webpage',
      url: 'https://www.alquilerautosquitoecuador.com/',
      name: 'Quitus Rent A Car - Alquiler de Autos en Quito',
      isPartOf: {
        '@id': 'https://www.alquilerautosquitoecuador.com/#website'
      },
      primaryImageOfPage: {
        '@id': 'https://www.alquilerautosquitoecuador.com/#primaryimage'
      },
      datePublished: '2023-01-26T19:09:28+00:00',
      dateModified: new Date().toISOString(),
      description: 'Quitus Rent a Car le ofrece el mejor servicio de alquiler y renta de autos en Quito. Excelentes precios y entrega donde requiera. Aceptamos todas las tarjetas de crédito. Servicio puerta a puerta, rastreo satelital, reserva en línea y más. Teléfonos: 0995367987 / 026010234.',
      breadcrumb: {
        '@id': 'https://www.alquilerautosquitoecuador.com/#breadcrumb'
      },
      inLanguage: 'es'
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.alquilerautosquitoecuador.com/#breadcrumb',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home'
        }
      ]
    }
  ]
}

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(jsonLd)
    }
  ]
})

useHead({
  htmlAttrs: {
    lang: 'es'
  },
  title: 'Quitus Rent A Car - Alquiler de Autos en Quito',
  meta: [
    {
      name: 'description',
      content: 'Quitus Rent a Car le ofrece el mejor servicio de alquiler y renta de autos en Quito. Excelentes precios y entrega donde requiera. Aceptamos todas las tarjetas de crédito. Servicio puerta a puerta, rastreo satelital, reserva en línea y más. Teléfonos: 0995367987 / 026010234.'
    },
    {
      property: 'og:locale',
      content: 'es_ES'
    },
    {
      property: 'og:type',
      content: 'website'
    },
    {
      property: 'og:title',
      content: 'Quitus Rent A Car - Alquiler de Autos en Quito'
    },
    {
      property: 'og:description',
      content: 'Quitus Rent a Car le ofrece el mejor servicio de alquiler y renta de autos en Quito. Excelentes precios y entrega donde requiera. Aceptamos todas las tarjetas de crédito. Servicio puerta a puerta, rastreo satelital, reserva en línea y más. Teléfonos: 0995367987 / 026010234.'
    },
    {
      property: 'og:url',
      content: 'https://www.alquilerautosquitoecuador.com/'
    },
    {
      property: 'og:site_name',
      content: 'Quitus Rent A Car'
    },
    {
      property: 'og:image',
      content: 'https://www.alquilerautosquitoecuador.com/wp-content/uploads/2023/06/scross_suzuki_2023_quitus.png'
    },
    {
      name: 'twitter:card',
      content: 'summary_large_image'
    },
    {
      name: 'twitter:label1',
      content: 'Alquiler de Autos'
    },
    {
      name: 'twitter:data1',
      content: 'Quito, Ecuador'
    },
    {
      name: 'keywords',
      content: 'alquiler autos Quito, renta de carros Ecuador, alquiler vehiculos, renta carros Quito, autos en alquiler'
    }
  ],
  link: [
    {
      rel: 'canonical',
      href: 'https://www.alquilerautosquitoecuador.com/'
    }
  ]
})
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.animate-slideIn {
  animation: slideIn 0.3s ease-out;
}
</style>

<style scoped>
</style>

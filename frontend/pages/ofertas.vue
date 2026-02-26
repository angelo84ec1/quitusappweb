<template>
  <div>
    <!-- Header -->
    <div class="bg-primary dark:bg-slate-900 py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-4xl font-bold text-white mb-4">{{ currentLanguage === 'es' ? 'Ofertas Especiales' : 'Special Offers' }}</h1>
        <p class="text-xl text-slate-200">{{ currentLanguage === 'es' ? 'Obtén grandes descuentos en tus rentas' : 'Get great discounts on your rentals' }}</p>
      </div>
    </div>

    <!-- Offers Grid -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div v-if="loading" class="flex items-center justify-center h-96">
        <div class="animate-spin">
          <svg class="w-12 h-12 text-brand-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </div>
      </div>

      <div v-else-if="ofertas.length === 0" class="text-center py-12">
        <p class="text-slate-600 dark:text-slate-400 text-lg">{{ currentLanguage === 'es' ? 'No hay ofertas disponibles en este momento' : 'No offers available at this time' }}</p>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="oferta in ofertas"
          :key="oferta.id"
          class="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition transform hover:-translate-y-2 border-l-4 border-brand-yellow"
        >
          <!-- Image -->
          <div v-if="oferta.imagen" class="h-48 bg-slate-200 dark:bg-slate-700 overflow-hidden">
            <img :src="oferta.imagen.url" :alt="oferta.titulo" class="w-full h-full object-cover hover:scale-105 transition" />
          </div>
          <div v-else class="h-48 bg-gradient-to-br from-brand-yellow to-primary flex items-center justify-center">
            <svg class="w-20 h-20 text-white opacity-50" fill="currentColor" viewBox="0 0 20 20">
              <path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" />
            </svg>
          </div>

          <!-- Content -->
          <div class="p-6">
            <!-- Badge -->
            <div class="flex items-center gap-2 mb-3">
              <span v-if="oferta.activa" class="inline-block bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs font-bold px-3 py-1 rounded-full">
                {{ currentLanguage === 'es' ? 'Activa' : 'Active' }}
              </span>
              <span class="inline-block bg-brand-yellow text-primary text-xs font-bold px-3 py-1 rounded-full">
                <span v-if="oferta.tipo_descuento === 'Porcentaje'">
                  -{{ oferta.porcentaje_descuento }}%
                </span>
                <span v-else>
                  -${{ oferta.monto_descuento }}
                </span>
              </span>
            </div>

            <!-- Title -->
            <h3 class="text-xl font-bold text-primary dark:text-white mb-2">
              {{ oferta.titulo }}
            </h3>

            <!-- Description -->
            <p class="text-slate-600 dark:text-slate-400 text-sm mb-4">
              {{ oferta.descripcion ? oferta.descripcion.substring(0, 100) + '...' : 'Disfruta de esta oferta especial en Quitus' }}
            </p>

            <!-- Validity -->
            <div class="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 mb-4">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>
                {{ currentLanguage === 'es' ? 'Válida hasta:' : 'Valid until:' }} {{ formatDate(oferta.fecha_fin) }}
              </span>
            </div>

            <!-- Requirements -->
            <div v-if="oferta.minimo_dias" class="text-sm text-slate-600 dark:text-slate-400 mb-4">
              {{ currentLanguage === 'es' ? 'Mínimo' : 'Minimum' }} {{ oferta.minimo_dias }} {{ currentLanguage === 'es' ? 'días' : 'days' }}
            </div>

            <!-- Code -->
            <div v-if="oferta.codigo_promocional" class="mb-4 p-3 bg-slate-100 dark:bg-slate-700 rounded-lg">
              <p class="text-xs text-slate-600 dark:text-slate-400 mb-1">Código Promocional:</p>
              <div class="flex items-center gap-2">
                <code class="font-bold text-primary dark:text-brand-yellow">
                  {{ oferta.codigo_promocional }}
                </code>
                <button
                  @click="copyCode(oferta.codigo_promocional)"
                  class="text-brand-yellow hover:text-yellow-600 transition"
                >
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                    <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
                  </svg>
                </button>
              </div>
            </div>

            <!-- Action Button -->
            <NuxtLink
              to="/vehiculos"
              class="w-full block text-center bg-brand-yellow hover:bg-yellow-300 text-primary px-4 py-3 rounded-lg font-bold transition shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              {{ currentLanguage === 'es' ? 'Reservar Ahora' : 'Book Now' }}
            </NuxtLink>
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
  title: 'Ofertas - Quitus Rent a Car'
})

const { currentLanguage, t } = useLanguage()
const loading = ref(true)
const ofertas = ref([])

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const copyCode = (code: string) => {
  if (process.client) {
    navigator.clipboard.writeText(code)
    // Aquí se podría mostrar un toast de confirmación
    console.log('Código copiado:', code)
  }
}

onMounted(async () => {
  try {
    // Aquí se haría la llamada real a la API
    // const response = await useApi().getOfertas()

    // Datos de ejemplo
    ofertas.value = [
      {
        id: 1,
        titulo: 'Descuento de Bienvenida',
        descripcion: 'Obtén 10% de descuento en tu primer alquiler con Quitus',
        tipo_descuento: 'Porcentaje',
        porcentaje_descuento: 10,
        monto_descuento: null,
        codigo_promocional: 'BIENVENIDA10',
        activa: true,
        minimo_dias: 1,
        fecha_fin: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        imagen: null
      },
      {
        id: 2,
        titulo: 'Renta Semanal',
        descripcion: 'Ahorra 20% en rentales de 7 días o más',
        tipo_descuento: 'Porcentaje',
        porcentaje_descuento: 20,
        monto_descuento: null,
        codigo_promocional: 'SEMANA20',
        activa: true,
        minimo_dias: 7,
        fecha_fin: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
        imagen: null
      },
      {
        id: 3,
        titulo: 'Renta Mensual Especial',
        descripcion: 'Descuento de $150 para rentales de 30 días',
        tipo_descuento: 'Monto fijo',
        porcentaje_descuento: null,
        monto_descuento: 150,
        codigo_promocional: 'MES150',
        activa: true,
        minimo_dias: 30,
        fecha_fin: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
        imagen: null
      },
      {
        id: 4,
        titulo: 'Ahorro en Grupo',
        descripcion: 'Renta 2 o más vehículos y obtén 15% de descuento',
        tipo_descuento: 'Porcentaje',
        porcentaje_descuento: 15,
        monto_descuento: null,
        codigo_promocional: 'GRUPO15',
        activa: true,
        minimo_dias: 1,
        fecha_fin: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
        imagen: null
      }
    ]
  } catch (error) {
    console.error('Error loading offers:', error)
  } finally {
    loading.value = false
  }
})
</script>

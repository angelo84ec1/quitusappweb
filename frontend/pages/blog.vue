<template>
  <div>
    <!-- Header -->
    <div class="bg-primary dark:bg-slate-900 py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-4xl font-bold text-white mb-4">{{ currentLanguage === 'es' ? 'Blog de Quitus' : 'Quitus Blog' }}</h1>
        <p class="text-xl text-slate-200">{{ currentLanguage === 'es' ? 'Consejos, historias y noticias sobre renta de vehículos' : 'Tips, stories and news about car rentals' }}</p>
      </div>
    </div>

    <!-- Blog Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div v-if="loading" class="flex items-center justify-center h-96">
        <div class="animate-spin">
          <svg class="w-12 h-12 text-brand-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </div>
      </div>

      <div v-else-if="articulos.length === 0" class="text-center py-12">
        <p class="text-slate-600 dark:text-slate-400 text-lg">{{ currentLanguage === 'es' ? 'No hay artículos disponibles' : 'No articles available' }}</p>
      </div>

      <div v-else>
        <!-- Featured Article -->
        <div v-if="articulos[0]" class="mb-16">
          <div class="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition">
            <div class="grid grid-cols-1 md:grid-cols-2">
              <!-- Image -->
              <div class="h-64 md:h-auto bg-slate-200 dark:bg-slate-700">
                <img
                  v-if="articulos[0].imagen"
                  :src="articulos[0].imagen.url"
                  :alt="articulos[0].titulo"
                  class="w-full h-full object-cover"
                />
                <div v-else class="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand-yellow to-primary">
                  <svg class="w-20 h-20 text-white opacity-50" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
                  </svg>
                </div>
              </div>

              <!-- Content -->
              <div class="p-8 flex flex-col justify-between">
                <div>
                  <div class="flex items-center gap-4 mb-4">
                    <span class="inline-block bg-brand-yellow text-primary text-xs font-bold px-3 py-1 rounded-full">
                      {{ articulos[0].categoria }}
                    </span>
                    <span class="text-slate-600 dark:text-slate-400 text-sm">
                      {{ formatDate(articulos[0].fecha_publicacion) }}
                    </span>
                  </div>
                  <h2 class="text-3xl font-bold text-primary dark:text-white mb-4">
                    {{ articulos[0].titulo }}
                  </h2>
                  <p class="text-slate-600 dark:text-slate-400 text-lg mb-4">
                    {{ articulos[0].extracto || articulos[0].contenido.substring(0, 150) + '...' }}
                  </p>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-slate-600 dark:text-slate-400 text-sm">{{ currentLanguage === 'es' ? 'Por' : 'By' }} {{ articulos[0].autor || 'Admin' }}</span>
                  <NuxtLink
                    :to="`/blog/${articulos[0].slug}`"
                    class="inline-block bg-brand-yellow hover:bg-yellow-300 text-primary px-6 py-2 rounded-full font-bold transition shadow-md hover:shadow-lg"
                  >
                    {{ currentLanguage === 'es' ? 'Leer Más' : 'Read More' }}
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Articles Grid -->
        <div>
          <h3 class="text-2xl font-bold text-primary dark:text-white mb-8">{{ currentLanguage === 'es' ? 'Últimos Artículos' : 'Latest Articles' }}</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div
              v-for="articulo in articulos.slice(1)"
              :key="articulo.id"
              class="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition transform hover:-translate-y-2"
            >
              <!-- Image -->
              <div class="h-48 bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <img
                  v-if="articulo.imagen"
                  :src="articulo.imagen.url"
                  :alt="articulo.titulo"
                  class="w-full h-full object-cover hover:scale-105 transition"
                />
                <div v-else class="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand-yellow to-primary">
                  <svg class="w-16 h-16 text-white opacity-50" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
                  </svg>
                </div>
              </div>

              <!-- Content -->
              <div class="p-6">
                <div class="flex items-center gap-2 mb-3">
                  <span class="inline-block bg-brand-yellow text-primary text-xs font-bold px-3 py-1 rounded-full">
                    {{ articulo.categoria }}
                  </span>
                </div>
                <h3 class="text-xl font-bold text-primary dark:text-white mb-2">
                  {{ articulo.titulo }}
                </h3>
                <p class="text-slate-600 dark:text-slate-400 text-sm mb-4">
                  {{ articulo.extracto || articulo.contenido.substring(0, 80) + '...' }}
                </p>
                <div class="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
                  <span>{{ formatDate(articulo.fecha_publicacion) }}</span>
                  <span class="flex items-center gap-1">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />
                    </svg>
                    {{ articulo.visualizaciones || 0 }}
                  </span>
                </div>
              </div>
            </div>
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
  title: 'Blog - Quitus Rent a Car'
})

const { currentLanguage, t } = useLanguage()
const loading = ref(true)
const articulos = ref([])

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

onMounted(async () => {
  try {
    // Aquí se haría la llamada real a la API
    // const response = await useApi().getBlog()

    // Datos con información real de ciudades y atractivos
    articulos.value = [
      {
        id: 1,
        titulo: 'Ambato: La Ciudad de las Flores y Frutas',
        slug: 'ambato-flores-frutas-ecuador',
        extracto: 'Descubre Ambato, conocida como la ciudad de las flores y frutas. A tan solo 2.5 horas de Quito, encuentra jardines botánicos, iglesias históricas y parques encantadores.',
        contenido: 'Ambato es la capital de la provincia de Tungurahua y uno de los destinos más hermosos de Ecuador. Ubicada a 155 km de Quito (2 horas y 30 minutos de viaje), esta ciudad de 2,577 msnm ofrece un clima agradable con temperaturas entre 14°C y 19°C.\n\nAtractivos Principales:\n• Jardín Botánico Atocha Liria: Un espacio perfecto para conectar con la naturaleza\n• Cascada Manto de la Novia: Una impresionante caída de agua en medio de la selva\n• Parque de los Enamorados: Ideal para parejas y familias\n• Catedral de Ambato: Joya arquitectónica del centro histórico\n• Parque Cevallos: Espacio cultural y recreativo en el corazón de la ciudad\n• Pueblo Indígena Chibuleo: Experiencia auténtica de la cultura local\n\nAmbato es perfecta para quienes buscan combinar naturaleza, cultura y gastronomía local en una aventura de fin de semana.',
        autor: 'Quitus Travel',
        categoria: 'Destinos',
        fecha_publicacion: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        visualizaciones: 345,
        imagen: { url: '/images/ambato.jpeg' },
        activo: true
      },
      {
        id: 2,
        titulo: 'Cotopaxi: El Segundo Volcán Más Alto de Ecuador',
        slug: 'cotopaxi-volcan-ecuador-aventura',
        extracto: 'Explora el majestuoso volcán Cotopaxi, a solo 2 horas de Quito. Trekking, cabalgatas y vistas espectaculares de la Laguna de Limpiopungo te esperan.',
        contenido: 'El Parque Nacional Cotopaxi es uno de los destinos más emocionantes de Ecuador. A tan solo 50 km (2 horas) al sur de Quito, este volcán activo de 5,897 metros de altura es el segundo más alto del país y el quinto volcán activo más alto del mundo.\n\nAtractivos y Actividades:\n• Laguna de Limpiopungo: Ubicada a 3,800 metros de altura, ofrece las vistas más espectaculares del volcán\n• Ascenso del Volcán: Aventura extrema con 80 minutos de caminata hasta la base, seguida de ascenso nocturno\n• Senderismo y Trekking: Múltiples rutas para todos los niveles\n• Paseos a Caballo: Cabalgar con los "chagras" (cowboys del páramo)\n• Observación de Vida Silvestre: Fauna única del páramo andino\n• Picnic con Vistas: Almuerza con el volcán de fondo\n\nEs el destino ideal para aventureros y amantes de la naturaleza que quieren vivir una experiencia única en las alturas.',
        autor: 'Quitus Adventures',
        categoria: 'Destinos',
        fecha_publicacion: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        visualizaciones: 612,
        imagen: { url: '/images/cotopaxi.jpg' },
        activo: true
      },
      {
        id: 3,
        titulo: 'San Lorenzo: Playas Vírgenes de la Costa Ecuatoriana',
        slug: 'san-lorenzo-playas-esmeraldas-ecuador',
        extracto: 'Descubre las playas vírgenes de San Lorenzo en la provincia de Esmeraldas. A 8 horas de Quito, encuentra manglares, reservas ecológicas y paisajes intactos.',
        contenido: 'San Lorenzo es un destino costero poco conocido pero absolutamente fascinante ubicado en la provincia de Esmeraldas, a 411 km de Quito (aproximadamente 8 horas de viaje). Posee el mejor puerto natural de Ecuador y oferece playas vírgenes sin explotar.\n\nAtractivos Principales:\n• Playas Vírgenes El Cauchal y San Pedro: Playas intactas con poco flujo de turismo\n• Manglares y Palmares: Ecosistemas únicos para explorar en bote\n• Reserva Ecológica Cayapas-Mataje: Ecoturismo y conservación a pocos kilómetros\n• Ríos Navegables: Cayapas, Bogotá, Tululbí y Cachaví para aventuras en agua\n• Playas Circundadas de Naturaleza: El Brujo, Playa de Cauchal - lugares para relajarse\n• Fauna Marina: Observación de vida marina y costera\n\nSan Lorenzo es perfecto para viajeros que buscan escapar del turismo masivo y disfrutar de playas pristinas, naturaleza intacta y experiencias auténticas de la costa ecuatoriana.',
        autor: 'Quitus Coastal',
        categoria: 'Destinos',
        fecha_publicacion: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
        visualizaciones: 489,
        imagen: { url: '/images/playa-de-san-lorenzo.jpg' },
        activo: true
      },
      {
        id: 4,
        titulo: 'Laguna de Yambo: Magia Andina a 1 Hora y Media de Quito',
        slug: 'laguna-yambo-cotopaxi-ecuador',
        extracto: 'Descubre la mágica Laguna de Yambo en Cotopaxi. A solo 1 hora y 32 minutos de Quito, una joya natural con color verde esmeralda rodeada de montañas.',
        contenido: 'La Laguna de Yambo es uno de los atractivos turísticos más representativos de la provincia de Cotopaxi, ubicada a 114.6 km de Quito (aproximadamente 1 hora y 32 minutos de viaje). Esta hermosa laguna se encuentra a 2,767 metros sobre el nivel del mar en el cantón de Yambo.\n\nCaracterísticas Principales:\n• Color Verde Esmeralda: Laguna de tonalidad verde vibrante que contrasta con el horizonte azulado\n• Montañas Circundantes: Bellas montañas andinas que rodean la laguna\n• Altitude: Ubicada a 2,767 msnm\n• Tarabita: Posee la tarabita más larga de Ecuador\n\nAtractivos y Actividades:\n• Paseos en Bote: Navega las aguas de la laguna\n• Caminatas: Senderos alrededor de la laguna con vistas espectaculares\n• Cabalgata: Cabalga por los paisajes andinos\n• Camping: Acampa bajo las estrellas de la sierra\n• Fotografía y Observación: Captura la belleza natural del lugar\n• Tarabita más Larga: Experimenta una aventura aérea única\n\nServicios Disponibles:\n• Servicio de Botes: Renta de botes para explorar la laguna\n• Cabañas: Alojamiento en cabañas tradicionales\n• Muelle: Pequeño muelle para acceso a la laguna\n\nLa Laguna de Yambo encierra una magia especial que atrae a turistas de todo Ecuador. Es el destino perfecto para quienes buscan escapar de la ciudad y conectar con la naturaleza andina en una aventura de menos de 2 horas desde Quito.',
        autor: 'Quitus Naturista',
        categoria: 'Destinos',
        fecha_publicacion: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        visualizaciones: 542,
        imagen: { url: '/images/yambo-turismo-ec.jpg' },
        activo: true
      }
    ]
  } catch (error) {
    console.error('Error loading blog:', error)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="min-h-screen bg-background-light dark:bg-background-dark">
    <!-- Header -->
    <div class="bg-primary dark:bg-slate-900 text-white p-6">
      <div class="max-w-7xl mx-auto">
        <h1 class="text-3xl font-bold">Mis Reservas</h1>
        <p class="text-slate-300">Gestiona todas tus reservas</p>
      </div>
    </div>

    <!-- Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Filters -->
      <div class="mb-8 flex flex-wrap gap-4">
        <button
          v-for="estado in estados"
          :key="estado"
          @click="filtroEstado = filtroEstado === estado ? '' : estado"
          :class="[
            'px-4 py-2 rounded-lg font-semibold transition',
            filtroEstado === estado
              ? 'bg-brand-yellow text-primary'
              : 'bg-surface-light dark:bg-surface-dark text-slate-700 dark:text-slate-300 hover:shadow-lg'
          ]"
        >
          {{ estado }}
        </button>
      </div>

      <!-- Reservas List -->
      <div v-if="loading" class="flex items-center justify-center h-96">
        <div class="animate-spin">
          <svg class="w-12 h-12 text-brand-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </div>
      </div>

      <div v-else-if="reservasFiltradas.length === 0" class="text-center py-12">
        <svg class="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p class="text-slate-600 dark:text-slate-400 text-lg">No hay reservas con ese filtro</p>
      </div>

      <div v-else class="space-y-6">
        <div
          v-for="reserva in reservasFiltradas"
          :key="reserva.id"
          class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg hover:shadow-xl transition p-6"
        >
          <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <!-- Vehículo Info -->
            <div>
              <h3 class="text-lg font-bold text-primary dark:text-white mb-2">Vehículo</h3>
              <p class="text-slate-700 dark:text-slate-300 font-semibold">{{ reserva.vehiculo }}</p>
              <p class="text-sm text-slate-600 dark:text-slate-400">Placa: {{ reserva.placa }}</p>
            </div>

            <!-- Fechas -->
            <div>
              <h3 class="text-lg font-bold text-primary dark:text-white mb-2">Período</h3>
              <p class="text-slate-700 dark:text-slate-300 font-semibold">{{ formatDate(reserva.desde) }}</p>
              <p class="text-sm text-slate-600 dark:text-slate-400">Hasta {{ formatDate(reserva.hasta) }}</p>
            </div>

            <!-- Monto -->
            <div>
              <h3 class="text-lg font-bold text-primary dark:text-white mb-2">Total</h3>
              <p class="text-slate-700 dark:text-slate-300 font-bold text-xl text-brand-yellow">${{ reserva.total }}</p>
              <p class="text-sm text-slate-600 dark:text-slate-400">{{ reserva.dias }} días</p>
            </div>

            <!-- Estado -->
            <div>
              <h3 class="text-lg font-bold text-primary dark:text-white mb-2">Estado</h3>
              <span :class="[
                'inline-block px-3 py-1 rounded-full text-sm font-bold',
                reserva.estado === 'Confirmada' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                reserva.estado === 'Pendiente' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                reserva.estado === 'Completada' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
              ]">
                {{ reserva.estado }}
              </span>
            </div>
          </div>

          <div class="border-t border-slate-200 dark:border-slate-700 pt-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <!-- Ubicaciones -->
              <div>
                <p class="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Lugares de Entrega</p>
                <div class="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <p><strong>Retiro:</strong> {{ reserva.lugarRetiro }}</p>
                  <p><strong>Devolución:</strong> {{ reserva.lugarDevolucion }}</p>
                </div>
              </div>

              <!-- Notas -->
              <div>
                <p class="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Notas</p>
                <p class="text-sm text-slate-600 dark:text-slate-400">{{ reserva.notas || 'Sin notas adicionales' }}</p>
              </div>
            </div>

            <!-- Actions -->
            <div class="flex flex-wrap gap-3">
              <NuxtLink
                :to="`/dashboard/reservas/${reserva.id}`"
                class="px-4 py-2 bg-brand-yellow hover:bg-yellow-300 text-primary rounded-lg font-bold transition"
              >
                Ver Detalles
              </NuxtLink>
              <button
                v-if="reserva.estado === 'Pendiente'"
                @click="cancelarReserva(reserva.id)"
                class="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-bold transition"
              >
                Cancelar
              </button>
              <button
                v-if="reserva.estado === 'Pendiente'"
                @click="procesoSiguiente(reserva.id)"
                class="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-bold transition"
              >
                Ir a Pago
              </button>
            </div>
          </div>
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
  title: 'Mis Reservas - Quitus'
})

const loading = ref(false)
const filtroEstado = ref('')

const estados = ['Todos', 'Pendiente', 'Confirmada', 'Completada', 'Cancelada']

const reservas = ref([
  {
    id: 1,
    numeroReserva: 'QT-2024-001',
    vehiculo: 'Toyota Corolla',
    placa: 'QT-1234',
    desde: '2024-02-10',
    hasta: '2024-02-15',
    dias: 5,
    total: 225,
    estado: 'Confirmada',
    lugarRetiro: 'Aeropuerto Mariscal Sucre',
    lugarDevolucion: 'Oficina Centro Quito',
    notas: 'Cliente requiere asiento para bebé'
  },
  {
    id: 2,
    numeroReserva: 'QT-2024-002',
    vehiculo: 'Hyundai i10',
    placa: 'QT-5678',
    desde: '2024-02-20',
    hasta: '2024-02-25',
    dias: 5,
    total: 175,
    estado: 'Pendiente',
    lugarRetiro: 'Quito Norte',
    lugarDevolucion: 'Quito Sur',
    notas: ''
  },
  {
    id: 3,
    numeroReserva: 'QT-2024-003',
    vehiculo: 'Nissan Versa',
    placa: 'QT-9012',
    desde: '2024-01-15',
    hasta: '2024-01-20',
    dias: 5,
    total: 200,
    estado: 'Completada',
    lugarRetiro: 'Quito Centro',
    lugarDevolucion: 'Quito Centro',
    notas: 'Viaje exitoso'
  }
])

const reservasFiltradas = computed(() => {
  if (!filtroEstado.value || filtroEstado.value === 'Todos') {
    return reservas.value
  }
  return reservas.value.filter(r => r.estado === filtroEstado.value)
})

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

const cancelarReserva = (id: number) => {
  if (confirm('¿Estás seguro de que deseas cancelar esta reserva?')) {
    const reserva = reservas.value.find(r => r.id === id)
    if (reserva) {
      reserva.estado = 'Cancelada'
    }
  }
}

const procesoSiguiente = (id: number) => {
  navigateTo('/dashboard/pago?reserva=' + id)
}
</script>

<template>
  <div class="min-h-screen bg-background-light dark:bg-background-dark">
    <!-- Header -->
    <header class="sticky top-0 z-50 bg-white dark:bg-surface-dark border-b border-border-light dark:border-slate-800 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex items-center justify-between">
          <h1 class="text-3xl font-bold text-primary dark:text-brand-yellow">Dashboard Admin</h1>
          <button
            @click="logout"
            class="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition-colors"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    </header>

    <!-- Navigation -->
    <nav class="bg-white dark:bg-surface-dark border-b border-border-light dark:border-slate-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex gap-8">
          <NuxtLink
            to="/admin"
            class="px-4 py-4 border-b-2 font-medium transition-colors"
            :class="$route.path === '/admin' ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text-main'"
          >
            <span class="material-icons inline mr-2 text-sm">dashboard</span>
            Dashboard
          </NuxtLink>
          <NuxtLink
            to="/admin/reservas"
            class="px-4 py-4 border-b-2 font-medium transition-colors"
            :class="$route.path.includes('reservas') ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text-main'"
          >
            <span class="material-icons inline mr-2 text-sm">event_note</span>
            Reservas
          </NuxtLink>
          <NuxtLink
            to="/admin/usuarios"
            class="px-4 py-4 border-b-2 font-medium transition-colors"
            :class="$route.path.includes('usuarios') ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text-main'"
          >
            <span class="material-icons inline mr-2 text-sm">people</span>
            Usuarios
          </NuxtLink>
          <NuxtLink
            to="/admin/pagos"
            class="px-4 py-4 border-b-2 font-medium transition-colors"
            :class="$route.path.includes('pagos') ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text-main'"
          >
            <span class="material-icons inline mr-2 text-sm">payment</span>
            Pagos
          </NuxtLink>
          <NuxtLink
            to="/admin/vehiculos"
            class="px-4 py-4 border-b-2 font-medium transition-colors"
            :class="$route.path.includes('vehiculos') ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text-main'"
          >
            <span class="material-icons inline mr-2 text-sm">directions_car</span>
            Admin Flota
          </NuxtLink>
          <NuxtLink
            to="/admin/reportes"
            class="px-4 py-4 border-b-2 font-medium transition-colors"
            :class="$route.path.includes('reportes') ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text-main'"
          >
            <span class="material-icons inline mr-2 text-sm">analytics</span>
            Reportes
          </NuxtLink>
          <NuxtLink
            to="/admin/contactos"
            class="px-4 py-4 border-b-2 font-medium transition-colors"
            :class="$route.path.includes('contactos') ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text-main'"
          >
            <span class="material-icons inline mr-2 text-sm">mail</span>
            Contactos
          </NuxtLink>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <!-- Metrics Cards -->
        <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-text-muted dark:text-slate-400 text-sm font-medium">Total Reservas</p>
              <p class="text-3xl font-bold text-text-main dark:text-white mt-2">{{ metrics.totalReservations }}</p>
            </div>
            <span class="material-icons text-4xl text-primary opacity-20">event_note</span>
          </div>
        </div>

        <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-text-muted dark:text-slate-400 text-sm font-medium">Ingresos (Mes)</p>
              <p class="text-3xl font-bold text-text-main dark:text-white mt-2">${{ metrics.monthlyRevenue.toFixed(2) }}</p>
            </div>
            <span class="material-icons text-4xl text-primary opacity-20">trending_up</span>
          </div>
        </div>

        <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-text-muted dark:text-slate-400 text-sm font-medium">Usuarios Activos</p>
              <p class="text-3xl font-bold text-text-main dark:text-white mt-2">{{ metrics.activeUsers }}</p>
            </div>
            <span class="material-icons text-4xl text-primary opacity-20">people</span>
          </div>
        </div>

        <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-text-muted dark:text-slate-400 text-sm font-medium">Pagos Pendientes</p>
              <p class="text-3xl font-bold text-text-main dark:text-white mt-2">{{ metrics.pendingPayments }}</p>
            </div>
            <span class="material-icons text-4xl text-primary opacity-20">payment</span>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800">
        <h2 class="text-xl font-bold text-text-main dark:text-white mb-4">Acciones Rápidas</h2>
        <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
          <NuxtLink
            to="/admin/reservas"
            class="p-4 rounded-lg border border-border-light dark:border-slate-700 hover:border-primary hover:bg-primary/5 transition-all text-center"
          >
            <span class="material-icons text-3xl text-primary mx-auto mb-2 block">event_note</span>
            <p class="font-medium text-text-main dark:text-white">Ver Reservas</p>
          </NuxtLink>

          <NuxtLink
            to="/admin/usuarios"
            class="p-4 rounded-lg border border-border-light dark:border-slate-700 hover:border-primary hover:bg-primary/5 transition-all text-center"
          >
            <span class="material-icons text-3xl text-primary mx-auto mb-2 block">people</span>
            <p class="font-medium text-text-main dark:text-white">Gestionar Usuarios</p>
          </NuxtLink>

          <NuxtLink
            to="/admin/pagos"
            class="p-4 rounded-lg border border-border-light dark:border-slate-700 hover:border-primary hover:bg-primary/5 transition-all text-center"
          >
            <span class="material-icons text-3xl text-primary mx-auto mb-2 block">payment</span>
            <p class="font-medium text-text-main dark:text-white">Ver Pagos</p>
          </NuxtLink>

          <NuxtLink
            to="/admin/vehiculos"
            class="p-4 rounded-lg border border-border-light dark:border-slate-700 hover:border-primary hover:bg-primary/5 transition-all text-center"
          >
            <span class="material-icons text-3xl text-primary mx-auto mb-2 block">directions_car</span>
            <p class="font-medium text-text-main dark:text-white">Admin Flota</p>
          </NuxtLink>

          <button
            @click="refreshData"
            class="p-4 rounded-lg border border-border-light dark:border-slate-700 hover:border-primary hover:bg-primary/5 transition-all text-center"
          >
            <span class="material-icons text-3xl text-primary mx-auto mb-2 block">refresh</span>
            <p class="font-medium text-text-main dark:text-white">Actualizar</p>
          </button>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800 mt-6">
        <h2 class="text-xl font-bold text-text-main dark:text-white mb-4">Actividad Reciente</h2>
        <div class="space-y-4">
          <div v-for="item in recentActivity" :key="item.id" class="flex items-center gap-4 p-4 rounded-lg border border-border-light dark:border-slate-700">
            <span class="material-icons text-primary">{{ item.icon }}</span>
            <div class="flex-1">
              <p class="font-medium text-text-main dark:text-white">{{ item.title }}</p>
              <p class="text-sm text-text-muted dark:text-slate-400">{{ item.description }}</p>
            </div>
            <span class="text-xs text-text-muted dark:text-slate-400">{{ item.time }}</span>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default',
  middleware: 'auth'
})

useHead({
  title: 'Admin Dashboard - Quitus Rent a Car'
})

const router = useRouter()
const { getReservasAdmin, getPagosAdmin, getUsuarios } = useApi()

// Metrics state
const metrics = ref({
  totalReservations: 0,
  monthlyRevenue: 0,
  activeUsers: 0,
  pendingPayments: 0
})

// Recent activity
const recentActivity = ref<any[]>([])

// Helper function to format time
const formatTimeAgo = (date: string): string => {
  if (!date) return 'recientemente'
  const now = new Date()
  const past = new Date(date)
  const seconds = Math.floor((now.getTime() - past.getTime()) / 1000)

  if (seconds < 60) return 'hace unos segundos'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `hace ${minutes}m`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `hace ${hours}h`
  const days = Math.floor(hours / 24)
  return `hace ${days}d`
}

const logout = async () => {
  localStorage.removeItem('auth_token')
  localStorage.removeItem('user_id')
  localStorage.removeItem('user_email')
  localStorage.removeItem('user_role')
  localStorage.removeItem('isAdmin')
  await router.push('/login')
}

const refreshData = async () => {
  try {
    console.log('[ADMIN] Loading dashboard data...')

    // Load all data
    const [reservasData, pagosData, usuariosData] = await Promise.all([
      getReservasAdmin(),
      getPagosAdmin(),
      getUsuarios()
    ])

    const reservas = Array.isArray(reservasData) ? reservasData : reservasData?.data || []
    const pagos = Array.isArray(pagosData) ? pagosData : pagosData?.data || []
    const usuarios = Array.isArray(usuariosData) ? usuariosData : usuariosData?.data || []

    console.log('[ADMIN] Data loaded:', { reservas: reservas.length, pagos: pagos.length, usuarios: usuarios.length })

    // Calculate metrics
    const now = new Date()
    const currentMonth = now.getMonth()
    const currentYear = now.getFullYear()

    const monthlyReservations = reservas.filter((r: any) => {
      const rDate = new Date(r.desde || r.createdAt)
      return rDate.getMonth() === currentMonth && rDate.getFullYear() === currentYear
    })

    const monthlyRevenueValue = monthlyReservations.reduce((sum: number, r: any) => sum + (r.total || 0), 0)

    const pendingPaymentsList = pagos.filter((p: any) => p.estado !== 'Confirmado')

    metrics.value = {
      totalReservations: reservas.length,
      monthlyRevenue: monthlyRevenueValue,
      activeUsers: usuarios.length,
      pendingPayments: pendingPaymentsList.length
    }

    console.log('[ADMIN] Metrics calculated:', metrics.value)

    // Build recent activity
    const activities: any[] = []

    // Add recent reservas
    reservas
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 2)
      .forEach((r: any) => {
        activities.push({
          id: `res-${r.id}`,
          icon: 'event_note',
          title: 'Nueva Reserva',
          description: `${r.usuario?.nombre || 'Usuario'} reservó ${r.vehiculo?.marca || 'vehículo'} por $${(r.total || 0).toFixed(2)}`,
          time: formatTimeAgo(r.createdAt)
        })
      })

    // Add recent users
    usuarios
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 2)
      .forEach((u: any) => {
        activities.push({
          id: `user-${u.id}`,
          icon: 'person_add',
          title: 'Nuevo Usuario',
          description: `${u.nombre} ${u.apellido} se registró`,
          time: formatTimeAgo(u.createdAt)
        })
      })

    // Add recent payments
    pagos
      .filter((p: any) => p.estado === 'Confirmado')
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 2)
      .forEach((p: any) => {
        activities.push({
          id: `pay-${p.id}`,
          icon: 'payment',
          title: 'Pago Confirmado',
          description: `Pago de $${(p.monto || 0).toFixed(2)} confirmado`,
          time: formatTimeAgo(p.createdAt)
        })
      })

    // Sort by most recent and limit to 5
    recentActivity.value = activities
      .sort((a: any, b: any) => {
        // Simple sort by keeping order but limit
        return 0
      })
      .slice(0, 5)

    console.log('[ADMIN] Recent activity updated:', recentActivity.value.length, 'items')
  } catch (error) {
    console.error('[ADMIN] Error loading dashboard:', error)
  }
}

onMounted(() => {
  // Load initial metrics
  refreshData()
})
</script>

<template>
  <div class="min-h-screen bg-background-light dark:bg-background-dark">
    <!-- Page Header -->
    <header class="sticky top-0 z-50 bg-white dark:bg-surface-dark border-b border-border-light dark:border-slate-800 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-secondary dark:text-white">Gestión de Usuarios</h1>
            <p class="text-slate-500 dark:text-slate-400 text-sm mt-1">Visualiza y administra los clientes registrados en la plataforma.</p>
          </div>
          <div class="flex gap-3">
            <NuxtLink
              to="/admin"
              class="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-surface-dark text-slate-700 dark:text-slate-200 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              <span class="material-icons text-[18px]">arrow_back</span>
              <span class="hidden sm:inline">Volver</span>
            </NuxtLink>
            <button
              @click="openCreateAdminModal"
              class="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-secondary-light text-white text-sm font-semibold transition-colors">
              <span class="material-icons text-[18px]">person_add</span>
              <span class="hidden sm:inline">Crear Admin</span>
            </button>
            <button @click="exportToCSV" class="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-surface-dark text-slate-700 dark:text-slate-200 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              <span class="material-icons text-[18px]">download</span>
              <span class="hidden sm:inline">Exportar CSV</span>
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Loading State -->
      <div v-if="isLoading" class="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
        <p class="text-blue-700 dark:text-blue-400">Cargando usuarios... {{ usuarios.length }} usuarios encontrados</p>
      </div>

      <!-- Error State -->
      <div v-if="error" class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
        <p class="text-red-700 dark:text-red-400">{{ error }}</p>
      </div>

      <!-- Filters Section -->
      <div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800 mb-6">
        <h2 class="text-lg font-bold text-text-main dark:text-white mb-4">Filtros por Grupo</h2>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button
            v-for="(count, filter) in filterCounts"
            :key="filter"
            @click="selectedFilter = filter"
            :class="[
              'rounded-lg border-2 p-4 text-left transition-all',
              selectedFilter === filter
                ? 'border-secondary bg-secondary/10 dark:bg-secondary/20'
                : 'border-slate-200 dark:border-slate-700 hover:border-secondary/50'
            ]"
          >
            <p class="text-sm font-medium text-slate-600 dark:text-slate-400">{{ getFilterLabel(filter) }}</p>
            <p class="text-3xl font-bold text-secondary dark:text-white mt-2">{{ count }}</p>
          </button>
        </div>
      </div>

      <!-- Search -->
      <div class="mb-6">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Buscar por nombre, email o teléfono..."
          class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-4 py-3"
        />
      </div>

      <!-- Users Table -->
      <div class="bg-white dark:bg-surface-dark rounded-lg shadow border border-border-light dark:border-slate-800 overflow-hidden">
        <table class="w-full text-left text-sm text-slate-600 dark:text-slate-300">
          <thead class="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold uppercase text-xs border-b border-slate-300 dark:border-slate-700">
            <tr>
              <th class="px-6 py-4">Nombre</th>
              <th class="px-6 py-4">Email</th>
              <th class="px-6 py-4">WhatsApp</th>
              <th class="px-6 py-4">Fecha Registro</th>
              <th class="px-6 py-4">Estado</th>
              <th class="px-6 py-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
            <tr v-for="usuario in paginatedUsers" :key="usuario.id" class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <td class="px-6 py-4">
                <div class="font-semibold text-slate-900 dark:text-white">{{ usuario.nombre }} {{ usuario.apellido || '' }}</div>
                <div class="text-xs text-slate-500 dark:text-slate-400">ID: {{ usuario.id }}</div>
              </td>
              <td class="px-6 py-4">{{ usuario.email }}</td>
              <td class="px-6 py-4">{{ usuario.telefono || 'N/A' }}</td>
              <td class="px-6 py-4">{{ formatDate(usuario.createdAt) }}</td>
              <td class="px-6 py-4">
                <span :class="getStatusClasses(usuario)" class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border">
                  {{ getStatus(usuario) }}
                </span>
              </td>
              <td class="px-6 py-4 text-right">
                <button
                  @click="deleteUsuario(usuario)"
                  class="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                  <span class="material-icons text-[18px]">delete</span>
                  <span class="text-xs">Eliminar</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Empty State -->
        <div v-if="filteredUsers.length === 0" class="flex flex-col items-center justify-center py-16 text-center">
          <span class="material-icons text-8xl text-slate-300 dark:text-slate-600 mb-4">person_off</span>
          <p class="text-slate-600 dark:text-slate-400 text-lg font-medium">No hay usuarios que mostrar</p>
          <p class="text-slate-500 dark:text-slate-500 text-sm mt-2">Intenta cambiar los filtros o la búsqueda</p>
        </div>
      </div>

      <!-- Pagination -->
      <div v-if="filteredUsers.length > 0" class="mt-6 flex items-center justify-between">
        <p class="text-sm text-slate-600 dark:text-slate-400">
          Mostrando <span class="font-semibold">{{ ((currentPage - 1) * itemsPerPage) + 1 }}</span> a
          <span class="font-semibold">{{ Math.min(currentPage * itemsPerPage, filteredUsers.length) }}</span> de
          <span class="font-semibold">{{ filteredUsers.length }}</span> usuarios
        </p>
        <div class="flex gap-2">
          <button
            @click="currentPage = Math.max(1, currentPage - 1)"
            :disabled="currentPage === 1"
            class="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 transition-colors"
          >
            Anterior
          </button>
          <div class="flex gap-1">
            <button
              v-for="page in totalPages"
              :key="page"
              @click="currentPage = page"
              :class="[
                'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                page === currentPage
                  ? 'bg-secondary text-white'
                  : 'border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
              ]"
            >
              {{ page }}
            </button>
          </div>
          <button
            @click="currentPage = Math.min(totalPages, currentPage + 1)"
            :disabled="currentPage >= totalPages"
            class="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 transition-colors"
          >
            Siguiente
          </button>
        </div>
      </div>

      <!-- Delete Confirmation Modal -->
      <div v-if="showDeleteModal" class="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
        <div class="bg-white dark:bg-surface-dark rounded-xl shadow-xl max-w-sm w-full p-6">
          <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">Confirmar eliminación</h3>
          <p class="text-slate-600 dark:text-slate-400 mb-6">
            ¿Está seguro de que desea eliminar a <span class="font-semibold">{{ usuarioToDelete?.nombre }} {{ usuarioToDelete?.apellido }}</span>? Esta acción no se puede deshacer.
          </p>
          <div class="flex gap-3 justify-end">
            <button
              @click="showDeleteModal = false"
              class="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              Cancelar
            </button>
            <button
              @click="confirmDelete"
              class="px-4 py-2 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition-colors"
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>

      <!-- Create Admin User Modal -->
      <div v-if="showCreateAdminModal" class="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
        <div class="bg-white dark:bg-surface-dark rounded-xl shadow-xl max-w-md w-full p-6">
          <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-4">Crear Administrador</h3>

          <form @submit.prevent="submitCreateAdmin" class="space-y-4">
            <!-- Nombre -->
            <div>
              <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Nombre</label>
              <input
                v-model="newAdminForm.nombre"
                type="text"
                required
                class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"
                placeholder="Nombre del administrador"
              />
            </div>

            <!-- Apellido -->
            <div>
              <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Apellido</label>
              <input
                v-model="newAdminForm.apellido"
                type="text"
                required
                class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"
                placeholder="Apellido del administrador"
              />
            </div>

            <!-- Tipo Documento -->
            <div>
              <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Tipo de Documento</label>
              <select
                v-model="newAdminForm.tipo_documento"
                class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"
              >
                <option value="Cédula">Cédula</option>
                <option value="Pasaporte">Pasaporte</option>
                <option value="RUC">RUC</option>
              </select>
            </div>

            <!-- Número Documento -->
            <div>
              <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Número de Documento</label>
              <input
                v-model="newAdminForm.numero_documento"
                type="text"
                required
                class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"
                placeholder="1234567890"
              />
            </div>

            <!-- Email -->
            <div>
              <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email</label>
              <input
                v-model="newAdminForm.email"
                type="email"
                required
                class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"
                placeholder="admin@ejemplo.com"
              />
            </div>

            <!-- Contraseña -->
            <div>
              <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Contraseña</label>
              <input
                v-model="newAdminForm.password"
                type="password"
                required
                class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"
                placeholder="Mínimo 6 caracteres"
              />
            </div>

            <!-- Error message -->
            <div v-if="createAdminError" class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
              <p class="text-red-700 dark:text-red-400 text-sm">{{ createAdminError }}</p>
            </div>

            <!-- Buttons -->
            <div class="flex gap-3 justify-end mt-6">
              <button
                type="button"
                @click="showCreateAdminModal = false"
                class="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                :disabled="isSubmittingAdmin"
                class="px-4 py-2 rounded-lg bg-secondary text-white font-medium hover:bg-secondary-light transition-colors disabled:opacity-50"
              >
                {{ isSubmittingAdmin ? 'Creando...' : 'Crear Administrador' }}
              </button>
            </div>
          </form>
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
  title: 'Gestión de Usuarios - Admin - Quitus Rent a Car'
})

const { getUsuarios, deleteUsuario: deleteUsuarioAPI, crearAdminUsuario } = useApi()
const { success: showSuccess, error: showError } = useToast()

// State
const usuarios = ref<any[]>([])
const searchQuery = ref('')
const selectedFilter = ref<'todos' | 'verificados' | 'pendientes' | 'administradores'>('todos')
const currentPage = ref(1)
const itemsPerPage = ref(10)
const isLoading = ref(false)
const error = ref('')
const showDeleteModal = ref(false)
const usuarioToDelete = ref<any>(null)
const showCreateAdminModal = ref(false)
const isSubmittingAdmin = ref(false)
const createAdminError = ref('')
const newAdminForm = ref({
  nombre: '',
  apellido: '',
  tipo_documento: 'Cédula',
  numero_documento: '',
  email: '',
  password: ''
})

// Load data
const loadData = async () => {
  isLoading.value = true
  error.value = ''

  try {
    console.log('[USUARIOS] Loading usuarios...')
    const data = await getUsuarios()
    console.log('[USUARIOS] API Response:', data)

    // Handle both response formats
    usuarios.value = Array.isArray(data) ? data : (data?.data || [])
    console.log('[USUARIOS] Loaded:', usuarios.value.length, 'usuarios')
  } catch (err: any) {
    console.error('[USUARIOS] Error:', err)
    error.value = err.message || 'Error al cargar usuarios'
    showError(error.value)
  } finally {
    isLoading.value = false
  }
}

// Computed
const filterCounts = computed(() => ({
  todos: usuarios.value.length,
  verificados: usuarios.value.filter(u => u.publishedAt && u.es_administrador !== true).length,
  pendientes: usuarios.value.filter(u => !u.publishedAt).length,
  administradores: usuarios.value.filter(u => u.es_administrador === true).length
}))

const filteredUsers = computed(() => {
  let filtered = usuarios.value

  // Apply status filter
  if (selectedFilter.value === 'verificados') {
    filtered = filtered.filter(u => u.publishedAt && u.es_administrador !== true)
  } else if (selectedFilter.value === 'pendientes') {
    filtered = filtered.filter(u => !u.publishedAt)
  } else if (selectedFilter.value === 'administradores') {
    filtered = filtered.filter(u => u.es_administrador === true)
  }

  // Apply search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(u =>
      u.nombre?.toLowerCase().includes(query) ||
      u.apellido?.toLowerCase().includes(query) ||
      u.email?.toLowerCase().includes(query) ||
      u.telefono?.includes(query)
    )
  }

  return filtered
})

const paginatedUsers = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredUsers.value.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(filteredUsers.value.length / itemsPerPage.value)
})

// Methods
const getFilterLabel = (filter: string) => {
  const labels: Record<string, string> = {
    todos: 'Todos los Usuarios',
    verificados: 'Clientes Verificados',
    pendientes: 'Pendientes de Validación',
    administradores: 'Administradores'
  }
  return labels[filter] || filter
}

const formatDate = (date: string | undefined) => {
  if (!date) return 'N/A'
  const d = new Date(date)
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
  return `${d.getDate()} ${months[d.getMonth()]}, ${d.getFullYear()}`
}

const getStatus = (usuario: any) => {
  if (usuario.es_administrador === true) return 'Administrador'
  if (!usuario.publishedAt) return 'Pendiente'
  return 'Activo'
}

const getStatusClasses = (usuario: any) => {
  if (usuario.es_administrador === true) {
    return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800'
  }
  if (!usuario.publishedAt) {
    return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800'
  }
  return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800'
}

const deleteUsuario = (usuario: any) => {
  usuarioToDelete.value = usuario
  showDeleteModal.value = true
}

const confirmDelete = async () => {
  if (!usuarioToDelete.value) return

  try {
    showDeleteModal.value = false
    isLoading.value = true
    await deleteUsuarioAPI(usuarioToDelete.value.id)
    showSuccess(`${usuarioToDelete.value.nombre} eliminado correctamente`)
    await loadData()
  } catch (err: any) {
    console.error('[USUARIOS] Error deleting:', err)
    showError('Error al eliminar usuario')
  } finally {
    isLoading.value = false
    usuarioToDelete.value = null
  }
}

const exportToCSV = () => {
  try {
    const headers = ['Nombre', 'Email', 'WhatsApp', 'Fecha Registro', 'Estado']
    const rows = filteredUsers.value.map(u => [
      `${u.nombre} ${u.apellido || ''}`,
      u.email,
      u.telefono || 'N/A',
      formatDate(u.createdAt),
      getStatus(u)
    ])

    const csv = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `usuarios-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)

    showSuccess('Usuarios exportados a CSV')
  } catch (err) {
    console.error('[USUARIOS] Export error:', err)
    showError('Error al exportar usuarios')
  }
}

const openCreateAdminModal = () => {
  showCreateAdminModal.value = true
  createAdminError.value = ''
  newAdminForm.value = {
    nombre: '',
    apellido: '',
    tipo_documento: 'Cédula',
    numero_documento: '',
    email: '',
    password: ''
  }
}

const submitCreateAdmin = async () => {
  createAdminError.value = ''

  // Validaciones
  if (!newAdminForm.value.nombre.trim()) {
    createAdminError.value = 'El nombre es requerido'
    return
  }
  if (!newAdminForm.value.apellido.trim()) {
    createAdminError.value = 'El apellido es requerido'
    return
  }
  if (!newAdminForm.value.numero_documento.trim()) {
    createAdminError.value = 'El número de documento es requerido'
    return
  }
  if (!newAdminForm.value.email.trim()) {
    createAdminError.value = 'El email es requerido'
    return
  }
  if (!newAdminForm.value.password || newAdminForm.value.password.length < 6) {
    createAdminError.value = 'La contraseña debe tener mínimo 6 caracteres'
    return
  }

  try {
    isSubmittingAdmin.value = true

    // Crear el usuario administrador en Strapi
    console.log('[USUARIOS] Creating admin user...')
    await crearAdminUsuario({
      nombre: newAdminForm.value.nombre,
      apellido: newAdminForm.value.apellido,
      tipo_documento: newAdminForm.value.tipo_documento,
      numero_documento: newAdminForm.value.numero_documento,
      email: newAdminForm.value.email,
      password: newAdminForm.value.password,
      es_administrador: true,
      aceptaTerminos: true,
      aceptaPrivacidad: true,
      pais: 'Ecuador',
      publishedAt: new Date().toISOString() // Publicar automáticamente
    })

    console.log('[USUARIOS] Admin user created successfully')
    showSuccess('Administrador creado correctamente')
    showCreateAdminModal.value = false

    // Recargar la lista de usuarios
    await loadData()
  } catch (err: any) {
    console.error('[USUARIOS] Error creating admin:', err)
    createAdminError.value = err.message || 'Error al crear el administrador'
    showError(createAdminError.value)
  } finally {
    isSubmittingAdmin.value = false
  }
}

// Lifecycle
onMounted(() => {
  console.log('[USUARIOS] Component mounted')
  loadData()
})

// Watch for filter changes to reset pagination
watch(selectedFilter, () => {
  currentPage.value = 1
})

watch(searchQuery, () => {
  currentPage.value = 1
})
</script>

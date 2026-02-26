<template>
  <div class="min-h-screen bg-background-light dark:bg-background-dark">

    <header class="sticky top-0 z-50 bg-white dark:bg-surface-dark border-b border-border-light dark:border-slate-800 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex items-center justify-between">
          <h1 class="text-3xl font-bold text-primary dark:text-brand-yellow">Gestionar Vehiculos</h1>
          <NuxtLink to="/admin" class="px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium transition-colors">
            Volver
          </NuxtLink>
        </div>
      </div>
    </header>
    <!-- Main Content -->
    <main class="flex h-[calc(100vh-64px)] overflow-hidden">
      <!-- Sidebar - Lista de Vehículos -->
      <aside class="w-full md:w-[350px] lg:w-[400px] flex flex-col border-r border-border-light dark:border-slate-700 bg-surface-light dark:bg-surface-dark shrink-0 z-10">
        <!-- Header del Sidebar -->
        <div class="p-4 border-b border-border-light dark:border-slate-800">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-lg font-bold text-text-main dark:text-white">Inventario</h2>
            <button @click="createNuevo" class="bg-primary/10 hover:bg-primary/20 border border-primary text-primary text-xs font-bold py-2 px-3 rounded-lg flex items-center gap-1 transition-colors">
              <span class="material-icons text-[16px]">add</span>
              Nuevo Auto
            </button>
          </div>

          <!-- Filtros por estado -->
          <div class="flex gap-2 overflow-x-auto pb-2">
            <button
              @click="filters.estado = ''"
              :class="[
                'flex shrink-0 items-center justify-center px-3 py-1.5 rounded-full text-xs font-medium transition-colors',
                filters.estado === ''
                  ? 'bg-primary text-text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-text-muted dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              ]"
            >
              Todos
            </button>
            <button
              @click="filters.estado = 'Disponible'"
              :class="[
                'flex shrink-0 items-center justify-center px-3 py-1.5 rounded-full text-xs font-medium transition-colors',
                filters.estado === 'Disponible'
                  ? 'bg-primary text-text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-text-muted dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              ]"
            >
              Disponibles
            </button>
            <button
              @click="filters.estado = 'En Renta'"
              :class="[
                'flex shrink-0 items-center justify-center px-3 py-1.5 rounded-full text-xs font-medium transition-colors',
                filters.estado === 'En Renta'
                  ? 'bg-primary text-text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-text-muted dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              ]"
            >
              En Renta
            </button>
          </div>

          <!-- Búsqueda -->
          <div class="relative mt-3">
            <span class="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">search</span>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Buscar por modelo o placa..."
              class="w-full pl-9 pr-3 py-2 bg-background-light dark:bg-slate-800 border-none rounded-lg text-sm focus:ring-1 focus:ring-primary/50 placeholder:text-slate-400 text-text-main dark:text-white"
            />
          </div>
        </div>

        <!-- Lista de Vehículos -->
        <div class="flex-1 overflow-y-auto p-3 space-y-2 bg-background-light dark:bg-neutral-900">
          <div v-if="filteredVehiculos.length === 0" class="text-center py-8 text-text-muted">
            <p class="text-sm">No hay vehículos</p>
          </div>

          <div
            v-for="vehiculo in filteredVehiculos"
            :key="vehiculo.id"
            @click="selectVehiculo(vehiculo)"
            :class="[
              'group cursor-pointer p-3 rounded-xl bg-surface-light dark:bg-surface-dark border-l-4 shadow-md ring-1 ring-slate-200/50 dark:ring-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all',
              selectedVehiculo?.id === vehiculo.id
                ? 'border-l-primary bg-slate-50 dark:bg-slate-800'
                : 'border-l-transparent'
            ]"
          >
            <div class="flex gap-3">
              <!-- Imagen thumbnail -->
              <div class="w-20 h-16 bg-slate-100 dark:bg-slate-800 rounded-lg bg-cover bg-center shrink-0 flex items-center justify-center overflow-hidden">
                <img
                  v-if="vehiculo.imagen?.url"
                  :src="`${config.public.apiBase}${vehiculo.imagen.url}`"
                  :alt="`${vehiculo.marca} ${vehiculo.modelo}`"
                  class="w-full h-full object-cover"
                />
                <span v-else class="material-icons text-slate-400 text-[32px]">directions_car</span>
              </div>

              <!-- Detalles -->
              <div class="flex-1 min-w-0">
                <div class="flex justify-between items-start mb-1">
                  <h3 class="text-slate-900 dark:text-white font-bold text-sm truncate">{{ vehiculo.marca }} {{ vehiculo.modelo }}</h3>
                  <span class="text-xs font-mono text-slate-400">{{ vehiculo.placa }}</span>
                </div>
                <p class="text-xs text-text-muted dark:text-slate-400 mb-2 truncate">{{ vehiculo.categoria || 'Auto' }} - Grupo X</p>
                <div class="flex items-center justify-between">
                  <span :class="getStatusBadgeClass(vehiculo.estado)" class="text-xs font-bold px-2 py-0.5 rounded">
                    {{ vehiculo.estado || 'Disponible' }}
                  </span>
                  <span class="text-xs font-bold text-slate-700 dark:text-slate-300">${{ vehiculo.precio_dia || 0 }}/día</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <!-- Panel de Detalles -->
      <section class="flex-1 flex flex-col min-w-0 bg-background-light dark:bg-neutral-900 overflow-y-auto">
        <!-- Header del Panel -->
        <div class="sticky top-0 z-10 bg-surface-light/80 dark:bg-surface-dark/90 backdrop-blur-md border-b border-border-light dark:border-slate-700 px-8 py-5 flex items-center justify-between flex-wrap gap-4">
          <div v-if="selectedVehiculo">
            <div class="flex items-center gap-3 mb-1">
              <h1 class="text-2xl font-bold text-text-main dark:text-white tracking-tight">{{ selectedVehiculo.marca }} {{ selectedVehiculo.modelo }} {{ selectedVehiculo.ano || ''}}</h1>
              <span :class="getStatusBadgeClass(selectedVehiculo.estado)" class="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {{ selectedVehiculo.estado || 'Disponible' }}
              </span>
            </div>
            <p class="text-text-muted dark:text-slate-400 text-sm">Placa: <span class="font-mono font-medium text-text-main dark:text-slate-300">{{ selectedVehiculo.placa }}</span> • ID: #FL-{{ selectedVehiculo.id }}</p>
          </div>

          <div v-if="selectedVehiculo" class="flex gap-3">
            <button
              @click="confirmDelete"
              class="flex items-center gap-2 px-4 py-2 rounded-lg border border-red-200 dark:border-red-900/50 bg-white dark:bg-surface-dark text-red-600 dark:text-red-400 text-sm font-semibold hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              <span class="material-icons text-[18px]">delete</span>
              <span class="hidden sm:inline">Eliminar</span>
            </button>
            <button
              @click="saveVehiculo"
              :disabled="loading"
              class="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-yellow-300 text-text-white font-bold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span class="material-icons text-[18px]">save</span>
              Guardar Cambios
            </button>
          </div>
        </div>

        <!-- Formulario de Detalles -->
        <div v-if="selectedVehiculo" class="p-8 max-w-7xl mx-auto w-full grid grid-cols-1 xl:grid-cols-12 gap-8">
          <!-- Columna Izquierda (Foto y Estado) -->
          <div class="xl:col-span-4 space-y-6">
            <!-- Foto Principal -->
            <div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-slate-700 overflow-hidden">
              <div class="p-1 bg-slate-100 dark:bg-slate-800">
                <div class="relative aspect-[4/3] w-full bg-slate-200 dark:bg-slate-700 rounded-lg overflow-hidden group">
                  <img
                    v-if="selectedVehiculo.imagen?.url"
                    :src="`${config.public.apiBase}${selectedVehiculo.imagen.url}`"
                    :alt="`${selectedVehiculo.marca} ${selectedVehiculo.modelo}`"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div v-else class="w-full h-full bg-gradient-to-br from-slate-300 to-slate-400 flex items-center justify-center">
                    <span class="material-icons text-white text-[64px]">directions_car</span>
                  </div>
                  <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      type="button"
                      @click="triggerImageUpload"
                      class="bg-white text-primary px-4 py-2 rounded-lg font-bold text-sm shadow-lg flex items-center gap-2 hover:bg-slate-50"
                    >
                      <span class="material-icons text-[18px]">upload</span>
                      Cambiar Foto
                    </button>
                  </div>
                </div>
              </div>
              <!-- Input file oculto -->
              <input
                ref="imageInput"
                type="file"
                accept="image/*"
                style="display: none"
                @change="handleImageUpload"
              />
              <div class="p-4 border-t border-border-light dark:border-slate-700">
                <h3 class="text-sm font-bold text-text-main dark:text-white mb-2">Galería Adicional</h3>
                <div class="grid grid-cols-4 gap-2">
                  <div class="aspect-square rounded-md bg-slate-100 dark:bg-slate-800 border border-border-light dark:border-slate-600 flex items-center justify-center cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                    <span class="material-icons text-slate-400">add</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Estado y Valor -->
            <div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-slate-700 overflow-hidden">
              <div class="bg-slate-50 dark:bg-slate-800/50 px-5 py-3 border-b border-border-light dark:border-slate-700 flex items-center gap-2">
                <span class="material-icons text-primary dark:text-primary text-[20px]">payments</span>
                <h3 class="font-bold text-text-main dark:text-white text-sm">Estado y Valor</h3>
              </div>
              <div class="p-5 space-y-4">
                <div>
                  <label class="block text-xs font-bold text-slate-500 uppercase mb-1">Estado Actual</label>
                  <select
                    v-model="selectedVehiculo.estado"
                    class="form-select w-full rounded-lg border-border-light dark:border-slate-600 bg-surface-light dark:bg-surface-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-sm"
                  >
                    <option value="Disponible">Disponible</option>
                    <option value="En Renta">En Renta</option>
                    <option value="Mantenimiento">Mantenimiento</option>
                    <option value="Inactivo">Inactivo</option>
                  </select>
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-bold text-slate-500 uppercase mb-1">Precio Diario</label>
                    <div class="relative">
                      <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                      <input
                        v-model.number="selectedVehiculo.precio_dia"
                        type="number"
                        step="0.01"
                        class="form-input w-full pl-7 rounded-lg border-border-light dark:border-slate-600 bg-surface-light dark:bg-surface-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-sm font-bold"
                      />
                    </div>
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-slate-500 uppercase mb-1">Garantía</label>
                    <div class="relative">
                      <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                      <input
                        v-model.number="selectedVehiculo.garantia"
                        type="number"
                        step="0.01"
                        class="form-input w-full pl-7 rounded-lg border-border-light dark:border-slate-600 bg-surface-light dark:bg-surface-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-sm"
                      />
                    </div>
                  </div>
                </div>

                <!-- Precios por Rango -->
                <div class="border-t border-border-light dark:border-slate-700 pt-4">
                  <h4 class="text-xs font-bold text-slate-500 uppercase mb-3">Precios por Rango de Días</h4>
                  <div class="grid grid-cols-2 gap-2">
                    <div>
                      <label class="block text-xs text-slate-500 mb-1">1-4 días</label>
                      <div class="relative">
                        <span class="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-xs">$</span>
                        <input
                          v-model.number="selectedVehiculo.precio_1_4_dias"
                          type="number"
                          step="0.01"
                          class="form-input w-full pl-6 rounded-lg border-border-light dark:border-slate-600 bg-surface-light dark:bg-surface-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label class="block text-xs text-slate-500 mb-1">5-8 días</label>
                      <div class="relative">
                        <span class="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-xs">$</span>
                        <input
                          v-model.number="selectedVehiculo.precio_5_8_dias"
                          type="number"
                          step="0.01"
                          class="form-input w-full pl-6 rounded-lg border-border-light dark:border-slate-600 bg-surface-light dark:bg-surface-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label class="block text-xs text-slate-500 mb-1">9-14 días</label>
                      <div class="relative">
                        <span class="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-xs">$</span>
                        <input
                          v-model.number="selectedVehiculo.precio_9_14_dias"
                          type="number"
                          step="0.01"
                          class="form-input w-full pl-6 rounded-lg border-border-light dark:border-slate-600 bg-surface-light dark:bg-surface-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label class="block text-xs text-slate-500 mb-1">15-21 días</label>
                      <div class="relative">
                        <span class="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-xs">$</span>
                        <input
                          v-model.number="selectedVehiculo.precio_15_21_dias"
                          type="number"
                          step="0.01"
                          class="form-input w-full pl-6 rounded-lg border-border-light dark:border-slate-600 bg-surface-light dark:bg-surface-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label class="block text-xs text-slate-500 mb-1">22-27 días</label>
                      <div class="relative">
                        <span class="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-xs">$</span>
                        <input
                          v-model.number="selectedVehiculo.precio_22_27_dias"
                          type="number"
                          step="0.01"
                          class="form-input w-full pl-6 rounded-lg border-border-light dark:border-slate-600 bg-surface-light dark:bg-surface-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label class="block text-xs text-slate-500 mb-1">28+ días</label>
                      <div class="relative">
                        <span class="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-xs">$</span>
                        <input
                          v-model.number="selectedVehiculo.precio_28_mas_dias"
                          type="number"
                          step="0.01"
                          class="form-input w-full pl-6 rounded-lg border-border-light dark:border-slate-600 bg-surface-light dark:bg-surface-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Columna Derecha (Información y Características) -->
          <div class="xl:col-span-8 space-y-6">
            <!-- Información del Vehículo -->
            <div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-slate-700 overflow-hidden">
              <div class="bg-slate-50 dark:bg-slate-800/50 px-6 py-3 border-b border-border-light dark:border-slate-700 flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <span class="material-icons text-primary dark:text-primary">directions_car</span>
                  <h3 class="font-bold text-text-main dark:text-white">Información del Vehículo</h3>
                </div>
              </div>
              <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="col-span-1 md:col-span-2 grid grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-1">Marca</label>
                    <input
                      v-model="selectedVehiculo.marca"
                      type="text"
                      class="form-input w-full rounded-lg border-border-light dark:border-slate-600 bg-surface-light dark:bg-surface-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-1">Modelo</label>
                    <input
                      v-model="selectedVehiculo.modelo"
                      type="text"
                      class="form-input w-full rounded-lg border-border-light dark:border-slate-600 bg-surface-light dark:bg-surface-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20"
                    />
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-1">Tipo de Vehículo</label>
                  <select
                    v-model="selectedVehiculo.categoria"
                    class="form-select w-full rounded-lg border-border-light dark:border-slate-600 bg-surface-light dark:bg-surface-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20"
                  >
                    <option>ECONOMICOS</option>
                    <option>SEDANES</option>
                    <option>SUV</option>
                    <option>LUJO</option>
                    <option>PASAJEROS_7</option>
                    <option>VANS</option>
                    <option>CAMIONETAS</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-1">Año de Fabricación</label>
                  <input
                    v-model.number="selectedVehiculo.ano"
                    type="number"
                    class="form-input w-full rounded-lg border-border-light dark:border-slate-600 bg-surface-light dark:bg-surface-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-1">Placa (Patente)</label>
                  <input
                    :value="selectedVehiculo.placa"
                    disabled
                    type="text"
                    class="form-input w-full rounded-lg border-border-light dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-500 cursor-not-allowed uppercase font-mono"
                  />
                  <p class="text-xs text-slate-400 mt-1">No editable por seguridad.</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-1">Kilometraje Actual</label>
                  <div class="relative">
                    <input
                      v-model.number="selectedVehiculo.kilometraje"
                      type="number"
                      class="form-input w-full pr-8 rounded-lg border-border-light dark:border-slate-600 bg-surface-light dark:bg-surface-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20"
                    />
                    <span class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">km</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Características y Equipamiento -->
            <div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-slate-700 overflow-hidden">
              <div class="bg-slate-50 dark:bg-slate-800/50 px-6 py-3 border-b border-border-light dark:border-slate-700 flex items-center gap-2">
                <span class="material-icons text-primary dark:text-primary">settings_suggest</span>
                <h3 class="font-bold text-text-main dark:text-white">Características y Equipamiento</h3>
              </div>
              <div class="p-6">
                <!-- Transmisión, Combustible, Color -->
                <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-6">
                  <div>
                    <label class="block text-xs font-bold text-slate-500 uppercase mb-2">Transmisión</label>
                    <div class="flex gap-2">
                      <label class="flex items-center gap-2 cursor-pointer border border-border-light dark:border-slate-600 rounded-lg p-2 flex-1 transition-all" :class="selectedVehiculo.transmision === 'Manual' ? 'bg-primary/10 border-primary text-primary' : ''">
                        <input
                          v-model="selectedVehiculo.transmision"
                          value="Manual"
                          type="radio"
                          class="text-primary focus:ring-primary border-border-light"
                        />
                        <span class="text-sm">Manual</span>
                      </label>
                      <label class="flex items-center gap-2 cursor-pointer border border-border-light dark:border-slate-600 rounded-lg p-2 flex-1 transition-all" :class="selectedVehiculo.transmision === 'Automática' ? 'bg-primary/10 border-primary text-primary' : ''">
                        <input
                          v-model="selectedVehiculo.transmision"
                          value="Automática"
                          type="radio"
                          class="text-primary focus:ring-primary border-border-light"
                        />
                        <span class="text-sm">Auto</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-slate-500 uppercase mb-2">Combustible</label>
                    <select
                      v-model="selectedVehiculo.tipo_combustible"
                      class="form-select w-full rounded-lg border-border-light dark:border-slate-600 bg-surface-light dark:bg-surface-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-sm py-2"
                    >
                      <option>Gasolina</option>
                      <option>Diesel</option>
                      <option>Híbrido</option>
                      <option>Eléctrico</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-slate-500 uppercase mb-2">Color</label>
                    <div class="flex items-center gap-2 border border-border-light dark:border-slate-600 rounded-lg px-3 py-1.5 bg-surface-light dark:bg-surface-dark">
                      <input
                        v-model="selectedVehiculo.color"
                        type="color"
                        class="h-6 w-8 rounded bg-transparent border-0 p-0 cursor-pointer"
                      />
                      <span class="text-sm text-text-main dark:text-slate-300">{{ selectedVehiculo.color || '#C0C0C0' }}</span>
                    </div>
                  </div>
                </div>

                <!-- Equipamiento (Checkboxes) -->
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  <label class="relative flex flex-col items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all hover:bg-slate-50 dark:hover:bg-slate-800" :class="selectedVehiculo.aire_acondicionado ? 'border-primary bg-primary/5 dark:bg-slate-800' : 'border-border-light dark:border-slate-700'">
                    <input
                      v-model="selectedVehiculo.aire_acondicionado"
                      type="checkbox"
                      class="absolute top-2 right-2 rounded text-primary focus:ring-primary border-border-light"
                    />
                    <span class="material-icons text-primary text-[24px]">ac_unit</span>
                    <span class="text-xs font-bold text-text-main dark:text-slate-200">Aire Acond.</span>
                  </label>
                  <label class="relative flex flex-col items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all hover:bg-slate-50 dark:hover:bg-slate-800" :class="selectedVehiculo.bluetooth ? 'border-primary bg-primary/5 dark:bg-slate-800' : 'border-border-light dark:border-slate-700'">
                    <input
                      v-model="selectedVehiculo.bluetooth"
                      type="checkbox"
                      class="absolute top-2 right-2 rounded text-primary focus:ring-primary border-border-light"
                    />
                    <span class="material-icons text-primary text-[24px]">bluetooth</span>
                    <span class="text-xs font-bold text-text-main dark:text-slate-200">Bluetooth</span>
                  </label>
                  <label class="relative flex flex-col items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all hover:bg-slate-50 dark:hover:bg-slate-800 border-border-light dark:border-slate-700">
                    <input
                      v-model="selectedVehiculo.gps"
                      type="checkbox"
                      class="absolute top-2 right-2 rounded text-primary focus:ring-primary border-border-light"
                    />
                    <span class="material-icons text-slate-400 text-[24px]">map</span>
                    <span class="text-xs font-bold text-text-main dark:text-slate-200">GPS</span>
                  </label>
                  <label class="relative flex flex-col items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all hover:bg-slate-50 dark:hover:bg-slate-800 border-border-light dark:border-slate-700">
                    <input
                      v-model="selectedVehiculo.isofix"
                      type="checkbox"
                      class="absolute top-2 right-2 rounded text-primary focus:ring-primary border-border-light"
                    />
                    <span class="material-icons text-slate-400 text-[24px]">child_friendly</span>
                    <span class="text-xs font-bold text-text-main dark:text-slate-200">Isofix</span>
                  </label>
                </div>

                <!-- Sliders: Asientos y Maletas -->
                <div class="mt-6 flex gap-6">
                  <div class="flex-1">
                    <label class="block text-xs font-bold text-slate-500 uppercase mb-2">Asientos</label>
                    <input
                      v-model.number="selectedVehiculo.capacidad_pasajeros"
                      min="2"
                      max="9"
                      type="range"
                      class="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                    <div class="flex justify-between text-xs text-slate-400 mt-1">
                      <span>2</span>
                      <span class="font-bold text-primary text-sm">{{ selectedVehiculo.capacidad_pasajeros || 5 }} Personas</span>
                      <span>9</span>
                    </div>
                  </div>
                  <div class="flex-1">
                    <label class="block text-xs font-bold text-slate-500 uppercase mb-2">Maletas</label>
                    <input
                      v-model.number="selectedVehiculo.maletas"
                      min="0"
                      max="6"
                      type="range"
                      class="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                    <div class="flex justify-between text-xs text-slate-400 mt-1">
                      <span>0</span>
                      <span class="font-bold text-primary text-sm">{{ selectedVehiculo.maletas || 2 }} Grandes</span>
                      <span>6</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Modal de Confirmación de Eliminación -->
    <div v-if="showDeleteModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-surface-light dark:bg-surface-dark rounded-lg shadow-lg p-6 max-w-sm mx-4">
        <h2 class="text-lg font-bold text-text-main dark:text-white mb-2">Confirmar eliminación</h2>
        <p class="text-text-muted dark:text-slate-400 mb-6">¿Estás seguro de que deseas eliminar el vehículo {{ selectedVehiculo?.marca }} {{ selectedVehiculo?.modelo }}? Esta acción no se puede deshacer.</p>
        <div class="flex gap-3 justify-end">
          <button
            @click="showDeleteModal = false"
            class="px-4 py-2 rounded-lg border border-border-light dark:border-slate-600 text-text-main dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            Cancelar
          </button>
          <button
            @click="deleteConfirmed"
            class="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors font-medium"
          >
            Eliminar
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
  title: 'Admin Flota - Quitus Rent a Car'
})

const router = useRouter()
const config = useRuntimeConfig()
const { getVehiculos, crearVehiculo, updateVehiculo, deleteVehiculo } = useApi()
const { success, error: showError } = useToast()

// Refs
const imageInput = ref<HTMLInputElement | null>(null)

// State
const vehiculos = ref<any[]>([])
const selectedVehiculo = ref<any>(null)
const searchQuery = ref('')
const loading = ref(false)
const showDeleteModal = ref(false)

const filters = ref({
  estado: ''
})

// Computed
const filteredVehiculos = computed(() => {
  return vehiculos.value.filter(v => {
    const matchesSearch = !searchQuery.value ||
      (v.marca?.toLowerCase() || '').includes(searchQuery.value.toLowerCase()) ||
      (v.modelo?.toLowerCase() || '').includes(searchQuery.value.toLowerCase()) ||
      (v.placa?.toLowerCase() || '').includes(searchQuery.value.toLowerCase())

    const matchesEstado = !filters.value.estado || v.estado === filters.value.estado

    return matchesSearch && matchesEstado
  })
})

// Methods
const getStatusBadgeClass = (estado: string) => {
  const classes: Record<string, string> = {
    'Disponible': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
    'En Renta': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
    'Mantenimiento': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
    'Inactivo': 'bg-slate-100 text-slate-700 dark:bg-slate-900/30 dark:text-slate-300'
  }
  return classes[estado] || classes['Disponible']
}

const loadVehiculos = async () => {
  try {
    const data = await getVehiculos()
    vehiculos.value = Array.isArray(data) ? data : (data.data || [])
    if (vehiculos.value.length > 0) {
      selectedVehiculo.value = vehiculos.value[0]
    }
  } catch (error) {
    console.error('Error loading vehiculos:', error)
    showError('Error al cargar vehículos')
  }
}

const selectVehiculo = (vehiculo: any) => {
  selectedVehiculo.value = vehiculo
}

const createNuevo = () => {
  selectedVehiculo.value = {
    marca: '',
    modelo: '',
    categoria: 'ECONOMICOS',
    ano: new Date().getFullYear(),
    placa: 'NEW-' + Math.random().toString(36).substring(7).toUpperCase(),
    kilometraje: 0,
    precio_dia: 0,
    precio_1_4_dias: 0,
    precio_5_8_dias: 0,
    precio_9_14_dias: 0,
    precio_15_21_dias: 0,
    precio_22_27_dias: 0,
    precio_28_mas_dias: 0,
    garantia: 0,
    estado: 'Disponible',
    transmision: 'Automática',
    tipo_combustible: 'Gasolina',
    color: '#C0C0C0',
    aire_acondicionado: false,
    bluetooth: false,
    gps: false,
    isofix: false,
    capacidad_pasajeros: 5,
    maletas: 2
  }
}

const triggerImageUpload = () => {
  imageInput.value?.click()
}

const handleImageUpload = async (event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return

  // Aquí se implementaría la lógica de upload de imagen
  console.log('Archivo seleccionado:', file.name)
  success('Función de subida de imagen en desarrollo')
}

const saveVehiculo = async () => {
  if (!selectedVehiculo.value?.marca || !selectedVehiculo.value?.modelo) {
    showError('Por favor completa los campos requeridos (Marca y Modelo)')
    return
  }

  loading.value = true
  try {
    if (selectedVehiculo.value.id) {
      // Update
      await updateVehiculo(selectedVehiculo.value.id, selectedVehiculo.value)
      success('Vehículo actualizado correctamente')
    } else {
      // Create
      const response = await crearVehiculo(selectedVehiculo.value)
      selectedVehiculo.value = response
      vehiculos.value.push(response)
      success('Vehículo creado correctamente')
    }
    await loadVehiculos()
  } catch (error: any) {
    console.error('Error saving vehiculo:', error)
    showError(error.message || 'Error al guardar vehículo')
  } finally {
    loading.value = false
  }
}

const confirmDelete = () => {
  if (!selectedVehiculo.value?.id) {
    showError('No se puede eliminar un vehículo nuevo')
    return
  }
  showDeleteModal.value = true
}

const deleteConfirmed = async () => {
  loading.value = true
  try {
    await deleteVehiculo(selectedVehiculo.value.id)
    success('Vehículo eliminado correctamente')
    showDeleteModal.value = false
    vehiculos.value = vehiculos.value.filter(v => v.id !== selectedVehiculo.value.id)
    selectedVehiculo.value = vehiculos.value[0] || null
  } catch (error: any) {
    console.error('Error deleting vehiculo:', error)
    showError(error.message || 'Error al eliminar vehículo')
  } finally {
    loading.value = false
  }
}

const logout = () => {
  localStorage.removeItem('auth_token')
  localStorage.removeItem('user_id')
  localStorage.removeItem('user_email')
  localStorage.removeItem('user_name')
  localStorage.removeItem('user_role')
  router.push('/login')
}

onMounted(() => {
  loadVehiculos()
})
</script>

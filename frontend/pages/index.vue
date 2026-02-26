<template>
  <div>
    <!-- Hero Section with Carousel -->
    <div class="relative w-full h-[650px] flex items-center justify-center overflow-hidden bg-primary">
      <!-- Image Carousel Background -->
      <div class="absolute inset-0 w-full h-full">
        <!-- Image with key for transitions -->
        <transition name="fade" mode="out-in">
          <img
            v-if="heroImages[currentImageIndex]"
            :key="currentImageIndex"
            :src="heroImages[currentImageIndex].url"
            :alt="heroImages[currentImageIndex].title"
            class="absolute inset-0 w-full h-full object-cover"
            loading="eager"
            @error="handleImageError"
          />
        </transition>

        <!-- Dark Overlay -->
        <div class="absolute inset-0 w-full h-full bg-gradient-to-r from-primary/80 to-primary/40 dark:from-black/70 dark:to-black/30"></div>
      </div>

      <!-- Content -->
      <div class="relative z-20 w-full px-4 flex items-center justify-center">
        <div class="text-center max-w-5xl">
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 drop-shadow-2xl tracking-tight leading-tight text-center">
            {{ currentLanguage === 'es' ? 'Descubre Ecuador con' : 'Discover Ecuador with' }} <br />
            <span class="text-brand-yellow inline-block mt-3">Quitus Rent a Car</span>
          </h1>
          <p class="text-lg md:text-xl lg:text-2xl text-slate-100 font-medium text-center drop-shadow-lg">
            {{ t('home.description') }}
          </p>
        </div>
      </div>

      <!-- Left Carousel Control -->
      <button
        @click="currentImageIndex = currentImageIndex === 0 ? heroImages.length - 1 : currentImageIndex - 1"
        class="absolute left-8 top-1/2 transform -translate-y-1/2 z-30 bg-white/30 hover:bg-white/60 text-white p-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110"
        :aria-label="currentLanguage === 'es' ? 'Imagen anterior' : 'Previous image'"
        type="button"
      >
        <span class="material-icons text-2xl">chevron_left</span>
      </button>

      <!-- Right Carousel Control -->
      <button
        @click="currentImageIndex = (currentImageIndex + 1) % heroImages.length"
        class="absolute right-8 top-1/2 transform -translate-y-1/2 z-30 bg-white/30 hover:bg-white/60 text-white p-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110"
        :aria-label="currentLanguage === 'es' ? 'Imagen siguiente' : 'Next image'"
        type="button"
      >
        <span class="material-icons text-2xl">chevron_right</span>
      </button>
    </div>

    <!-- Booking Form -->
    <div class="relative w-full mx-auto px-3 sm:px-4 md:px-6 lg:px-8 -mt-20 sm:-mt-32 md:-mt-48 z-20 mb-12 sm:mb-20 max-w-7xl">
      <div class="bg-surface-light dark:bg-surface-dark rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 border-t-4 sm:border-t-8 border-brand-yellow">
        <h2 class="text-xl sm:text-2xl font-bold text-primary dark:text-brand-yellow mb-4 sm:mb-6 flex items-center gap-2">
          <span class="material-icons text-xl sm:text-2xl">directions_car</span>
          {{ t('home.book_vehicle') }}
        </h2>
        <form @submit.prevent="searchVehicles">
          <!-- Fila 1: Ubicaciones -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-5">
            <!-- Pickup Location -->
            <div>
              <label class="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-2" for="pickup-location">
                {{ t('home.pickup_location') }}
              </label>
              <select
                v-model="searchForm.pickupLocation"
                class="block w-full rounded-xl border-2 border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-md focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow text-xs sm:text-sm py-3 px-3 font-medium appearance-none cursor-pointer"
                id="pickup-location"
              >
                <option value="">{{ t('home.select_location') }}</option>
                <option>Aeropuerto Mariscal Sucre (UIO)</option>
                <option>Quito Norte</option>
                <option>Quito Centro</option>
                <option>Quito Sur</option>
              </select>
            </div>

            <!-- Dropoff Location -->
            <div>
              <label class="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-2" for="dropoff-location">
                {{ t('home.dropoff_location') }}
              </label>
              <select
                v-model="searchForm.dropoffLocation"
                class="block w-full rounded-xl border-2 border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-md focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow text-xs sm:text-sm py-3 px-3 font-medium appearance-none cursor-pointer"
                id="dropoff-location"
              >
                <option value="">{{ t('home.same_as_pickup') }}</option>
                <option>Aeropuerto Mariscal Sucre (UIO)</option>
                <option>Quito Norte</option>
                <option>Guayaquil</option>
              </select>
            </div>
          </div>

          <!-- Fila 2: Fechas, Horas y Botón -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            <!-- Pickup Date -->
            <div>
              <DatePickerCustom
                v-model="searchForm.pickupDate"
                :label="t('home.pickup_date')"
                id="pickup-date"
                :min-date="today"
                :error-message="pickupDateError"
                @validate="handlePickupDateValidate"
              />
            </div>

            <!-- Pickup Time -->
            <div>
              <TimePickerModal
                v-model="searchForm.pickupTime"
                :label="t('home.pickup_time')"
                :min-time="minPickupTime"
                :is-today="searchForm.pickupDate === today"
                :current-time="currentTimeEcuador"
              />
              <p v-if="pickupTimeError" class="text-xs text-red-600 dark:text-red-400 mt-1">
                {{ pickupTimeError }}
              </p>
            </div>

            <!-- Dropoff Date -->
            <div>
              <DatePickerCustom
                v-model="searchForm.dropoffDate"
                :label="t('home.dropoff_date')"
                id="dropoff-date"
                :min-date="searchForm.pickupDate || today"
                :error-message="dropoffDateError"
                @validate="handleDropoffDateValidate"
              />
            </div>

            <!-- Dropoff Time -->
            <div>
              <TimePickerModal
                v-model="searchForm.dropoffTime"
                :label="t('home.dropoff_time')"
                current-time="00:00"
              />
            </div>

            <!-- Search Button -->
            <div class="flex items-end">
              <button
                type="submit"
                class="w-full bg-brand-yellow hover:bg-yellow-300 active:scale-95 text-primary font-extrabold py-4 px-2 sm:px-3 rounded-xl shadow-lg hover:shadow-xl transition-all transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-yellow flex justify-center items-center gap-1 sm:gap-2 text-xs sm:text-sm"
              >
                <span class="material-icons text-sm">search</span>
                <span class="hidden sm:inline">{{ t('home.search_button') }}</span>
                <span class="sm:hidden">{{ t('home.search_button') }}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>

    <!-- Featured Fleet Section with Category Carousels -->
    <section class="w-full mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-12 max-w-7xl">
      <div class="text-center mb-8 sm:mb-12">
        <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">{{ t('home.fleet_title') }}</h2>
        <p class="mt-2 sm:mt-4 text-sm sm:text-lg text-slate-600 dark:text-slate-400">{{ t('home.fleet_subtitle') }}</p>
      </div>

      <!-- SUV Row Carousel -->
      <div class="mb-12 sm:mb-16">
        <h3 class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
          <span class="material-icons text-xl sm:text-2xl text-primary dark:text-brand-yellow">directions_car</span>
          {{ currentLanguage === 'es' ? 'Categoría SUV' : 'SUV Category' }}
        </h3>
        <div class="relative">
          <!-- Left Arrow SUV -->
          <button
            @click="suvCarouselIndex = suvCarouselIndex === 0 ? suvVehicles.length - 1 : suvCarouselIndex - 1"
            v-if="suvVehicles.length > 3"
            class="absolute left-0 top-1/2 transform -translate-y-1/2 -ml-0 md:-ml-6 z-10 bg-primary hover:bg-primary/80 dark:bg-slate-700 dark:hover:bg-slate-600 text-white p-2 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hidden md:block"
            :aria-label="currentLanguage === 'es' ? 'Vehículos anteriores' : 'Previous vehicles'"
            type="button"
          >
            <span class="material-icons">chevron_left</span>
          </button>

          <!-- Vehicles Grid SUV -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 px-0 sm:px-2 md:px-4">
            <div
              v-for="(vehicle, index) in displayedSuvVehicles"
              :key="`suv-${vehicle.id}-${index}`"
              class="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-lg overflow-hidden border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 group hover:-translate-y-1"
            >
              <div class="h-52 overflow-hidden relative bg-slate-50 dark:bg-slate-800">
                <div class="w-full h-full bg-center bg-contain bg-no-repeat" :style="{ backgroundImage: `url('${getVehicleImage(vehicle)}')` }"></div>
                <div class="absolute top-4 right-4 bg-brand-yellow text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-sm">
                  {{ vehicle.categoria }}
                </div>
              </div>
              <div class="p-6">
                <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">{{ vehicle.marca }} {{ vehicle.modelo }}</h3>
                <p class="text-sm text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-3">
                  <span class="flex items-center gap-1">
                    <span class="material-icons text-sm text-primary dark:text-brand-yellow">{{ vehicle.transmision === 'Manual' ? 'settings' : 'settings_suggest' }}</span>
                    {{ vehicle.transmision }}
                  </span>
                  <span class="flex items-center gap-1">
                    <span class="material-icons text-sm text-primary dark:text-brand-yellow">person</span>
                    {{ vehicle.capacidad_pasajeros }}
                  </span>
                  <span v-if="vehicle.aire_acondicionado" class="flex items-center gap-1">
                    <span class="material-icons text-sm text-primary dark:text-brand-yellow">ac_unit</span>
                    A/C
                  </span>
                </p>
                <div class="flex justify-between items-center border-t border-slate-200 dark:border-slate-700 pt-4">
                  <div>
                    <span class="text-xs text-slate-500 dark:text-slate-400 block font-medium">{{ t('home.daily_rate') }}</span>
                    <span class="text-2xl font-bold text-primary dark:text-brand-yellow">${{ vehicle.precio_dia }}</span>
                  </div>
                  <button class="text-primary dark:text-blue-300 font-bold hover:text-blue-700 dark:hover:text-white flex items-center gap-1 transition">
                    {{ t('home.view_details') }} <span class="material-icons text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Arrow SUV -->
          <button
            @click="suvCarouselIndex = (suvCarouselIndex + 1) % suvVehicles.length"
            v-if="suvVehicles.length > 3"
            class="absolute right-0 top-1/2 transform -translate-y-1/2 -mr-0 md:-mr-6 z-10 bg-primary hover:bg-primary/80 dark:bg-slate-700 dark:hover:bg-slate-600 text-white p-2 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hidden md:block"
            :aria-label="currentLanguage === 'es' ? 'Próximos vehículos' : 'Next vehicles'"
            type="button"
          >
            <span class="material-icons">chevron_right</span>
          </button>
        </div>
      </div>

      <!-- Luxury Row Carousel -->
      <div v-if="luxuryVehicles.length > 0">
        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
          <span class="material-icons text-primary dark:text-brand-yellow">diamond</span>
          {{ currentLanguage === 'es' ? 'Categoría Lujo' : 'Luxury Category' }}
        </h3>
        <div class="relative">
          <!-- Left Arrow Luxury -->
          <button
            @click="luxuryCarouselIndex = luxuryCarouselIndex === 0 ? luxuryVehicles.length - 1 : luxuryCarouselIndex - 1"
            v-if="luxuryVehicles.length > 3"
            class="absolute left-0 top-1/2 transform -translate-y-1/2 -ml-0 md:-ml-6 z-10 bg-primary hover:bg-primary/80 dark:bg-slate-700 dark:hover:bg-slate-600 text-white p-2 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hidden md:block"
            :aria-label="currentLanguage === 'es' ? 'Vehículos anteriores' : 'Previous vehicles'"
            type="button"
          >
            <span class="material-icons">chevron_left</span>
          </button>

          <!-- Vehicles Grid Luxury -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-2 md:px-4">
            <div
              v-for="(vehicle, index) in displayedLuxuryVehicles"
              :key="`luxury-${vehicle.id}-${index}`"
              class="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-lg overflow-hidden border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 group hover:-translate-y-1"
            >
              <div class="h-52 overflow-hidden relative bg-slate-50 dark:bg-slate-800">
                <div class="w-full h-full bg-center bg-contain bg-no-repeat" :style="{ backgroundImage: `url('${getVehicleImage(vehicle)}')` }"></div>
                <div class="absolute top-4 right-4 bg-brand-yellow text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-sm">
                  {{ vehicle.categoria }}
                </div>
              </div>
              <div class="p-6">
                <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">{{ vehicle.marca }} {{ vehicle.modelo }}</h3>
                <p class="text-sm text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-3">
                  <span class="flex items-center gap-1">
                    <span class="material-icons text-sm text-primary dark:text-brand-yellow">{{ vehicle.transmision === 'Manual' ? 'settings' : 'settings_suggest' }}</span>
                    {{ vehicle.transmision }}
                  </span>
                  <span class="flex items-center gap-1">
                    <span class="material-icons text-sm text-primary dark:text-brand-yellow">person</span>
                    {{ vehicle.capacidad_pasajeros }}
                  </span>
                  <span v-if="vehicle.aire_acondicionado" class="flex items-center gap-1">
                    <span class="material-icons text-sm text-primary dark:text-brand-yellow">ac_unit</span>
                    A/C
                  </span>
                </p>
                <div class="flex justify-between items-center border-t border-slate-200 dark:border-slate-700 pt-4">
                  <div>
                    <span class="text-xs text-slate-500 dark:text-slate-400 block font-medium">{{ t('home.daily_rate') }}</span>
                    <span class="text-2xl font-bold text-primary dark:text-brand-yellow">${{ vehicle.precio_dia }}</span>
                  </div>
                  <button class="text-primary dark:text-blue-300 font-bold hover:text-blue-700 dark:hover:text-white flex items-center gap-1 transition">
                    {{ t('home.view_details') }} <span class="material-icons text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Arrow Luxury -->
          <button
            @click="luxuryCarouselIndex = (luxuryCarouselIndex + 1) % luxuryVehicles.length"
            v-if="luxuryVehicles.length > 3"
            class="absolute right-0 top-1/2 transform -translate-y-1/2 -mr-0 md:-mr-6 z-10 bg-primary hover:bg-primary/80 dark:bg-slate-700 dark:hover:bg-slate-600 text-white p-2 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hidden md:block"
            :aria-label="currentLanguage === 'es' ? 'Próximos vehículos' : 'Next vehicles'"
            type="button"
          >
            <span class="material-icons">chevron_right</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Blog Section -->
    <section class="py-16 bg-white dark:bg-background-dark">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-slate-900 dark:text-white">{{ currentLanguage === 'es' ? 'Blog' : 'Blog' }}</h2>
          <p class="mt-2 text-lg text-slate-600 dark:text-slate-400">{{ currentLanguage === 'es' ? 'Descubre los mejores destinos turísticos de Ecuador' : 'Discover the best tourist destinations in Ecuador' }}</p>
        </div>

        <!-- Blog Articles Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Article 1: Cotopaxi -->
          <div class="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition transform hover:-translate-y-2">
            <!-- Image -->
            <div class="h-48 bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <img
                src="/images/cotopaxi.jpg"
                alt="Cotopaxi"
                class="w-full h-full object-cover hover:scale-105 transition"
              />
            </div>

            <!-- Content -->
            <div class="p-6">
              <div class="flex items-center gap-2 mb-3">
                <span class="inline-block bg-brand-yellow text-primary text-xs font-bold px-3 py-1 rounded-full">
                  {{ currentLanguage === 'es' ? 'Destinos' : 'Destinations' }}
                </span>
              </div>
              <h3 class="text-xl font-bold text-primary dark:text-white mb-2">
                {{ currentLanguage === 'es' ? 'Cotopaxi: El Segundo Volcán Más Alto de Ecuador' : 'Cotopaxi: Ecuador\'s Second Highest Volcano' }}
              </h3>
              <p class="text-slate-600 dark:text-slate-400 text-sm mb-4">
                {{ currentLanguage === 'es' ? 'Explora el majestuoso volcán Cotopaxi, a solo 2 horas de Quito. Trekking, cabalgatas y vistas espectaculares de la Laguna de Limpiopungo te esperan.' : 'Explore the majestic Cotopaxi volcano, just 2 hours from Quito. Trekking, horseback riding and spectacular views await.' }}
              </p>
              <div class="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
                <span>{{ currentLanguage === 'es' ? '10 de febrero' : 'February 10' }}</span>
                <span class="flex items-center gap-1">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />
                  </svg>
                  612
                </span>
              </div>
            </div>
          </div>

          <!-- Article 2: San Lorenzo -->
          <div class="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition transform hover:-translate-y-2">
            <!-- Image -->
            <div class="h-48 bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <img
                src="/images/playa-de-san-lorenzo.jpg"
                alt="San Lorenzo"
                class="w-full h-full object-cover hover:scale-105 transition"
              />
            </div>

            <!-- Content -->
            <div class="p-6">
              <div class="flex items-center gap-2 mb-3">
                <span class="inline-block bg-brand-yellow text-primary text-xs font-bold px-3 py-1 rounded-full">
                  {{ currentLanguage === 'es' ? 'Destinos' : 'Destinations' }}
                </span>
              </div>
              <h3 class="text-xl font-bold text-primary dark:text-white mb-2">
                {{ currentLanguage === 'es' ? 'San Lorenzo: Playas Vírgenes de la Costa' : 'San Lorenzo: Virgin Beaches of the Coast' }}
              </h3>
              <p class="text-slate-600 dark:text-slate-400 text-sm mb-4">
                {{ currentLanguage === 'es' ? 'Descubre las playas vírgenes de San Lorenzo en la provincia de Esmeraldas. A 8 horas de Quito, encuentra manglares, reservas ecológicas y paisajes intactos.' : 'Discover the virgin beaches of San Lorenzo. 8 hours from Quito, find mangroves, ecological reserves and pristine landscapes.' }}
              </p>
              <div class="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
                <span>{{ currentLanguage === 'es' ? '12 de febrero' : 'February 12' }}</span>
                <span class="flex items-center gap-1">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />
                  </svg>
                  489
                </span>
              </div>
            </div>
          </div>

          <!-- Article 3: Laguna de Yambo -->
          <div class="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition transform hover:-translate-y-2">
            <!-- Image -->
            <div class="h-48 bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <img
                src="/images/yambo-turismo-ec.jpg"
                alt="Laguna de Yambo"
                class="w-full h-full object-cover hover:scale-105 transition"
              />
            </div>

            <!-- Content -->
            <div class="p-6">
              <div class="flex items-center gap-2 mb-3">
                <span class="inline-block bg-brand-yellow text-primary text-xs font-bold px-3 py-1 rounded-full">
                  {{ currentLanguage === 'es' ? 'Destinos' : 'Destinations' }}
                </span>
              </div>
              <h3 class="text-xl font-bold text-primary dark:text-white mb-2">
                {{ currentLanguage === 'es' ? 'Laguna de Yambo: Magia Andina a 1 Hora y Media' : 'Laguna de Yambo: Andean Magic 1.5 Hours Away' }}
              </h3>
              <p class="text-slate-600 dark:text-slate-400 text-sm mb-4">
                {{ currentLanguage === 'es' ? 'Descubre la mágica Laguna de Yambo en Cotopaxi. A solo 1 hora y 32 minutos de Quito, una joya natural con color verde esmeralda rodeada de montañas.' : 'Discover the magical Laguna de Yambo. Just 1.5 hours from Quito, a natural gem with emerald green water surrounded by mountains.' }}
              </p>
              <div class="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
                <span>{{ currentLanguage === 'es' ? '13 de febrero' : 'February 13' }}</span>
                <span class="flex items-center gap-1">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />
                  </svg>
                  542
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Google Reviews Section -->
    <section class="bg-slate-50 dark:bg-slate-900 py-8 sm:py-12 md:py-16 px-3 sm:px-4 md:px-0">
      <div class="max-w-7xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8">
        <div class="text-center mb-8 sm:mb-12">
          <div class="inline-flex items-center justify-center mb-4 sm:mb-6 overflow-x-auto max-w-full">
            <span class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-700 dark:text-white flex items-center gap-1 sm:gap-2 md:gap-3 whitespace-nowrap">
              <span class="text-blue-500">G</span><span class="text-red-500">o</span><span class="text-yellow-500">o</span><span class="text-blue-500">g</span><span class="text-green-500">l</span><span class="text-red-500">e</span>
              <span class="text-slate-800 dark:text-slate-200 font-bold">Reviews</span>
            </span>
          </div>
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 sm:mb-6 px-2">{{ t('home.testimonials_title') }}</h2>

          <!-- Loading state -->
          <div v-if="reviewsLoading" class="flex justify-center items-center gap-2 sm:gap-3">
            <svg class="animate-spin h-5 w-5 sm:h-6 sm:w-6 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{{ currentLanguage === 'es' ? 'Cargando reseñas...' : 'Loading reviews...' }}</span>
          </div>

          <!-- Average rating display -->
          <div v-else class="flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-3 md:gap-4 px-2">
            <div class="flex gap-0.5">
              <span v-for="i in 5" :key="i" class="material-icons text-xl sm:text-2xl md:text-3xl text-yellow-400">{{ i <= Math.round(googleAverageRating) ? 'star' : 'star_border' }}</span>
            </div>
            <span class="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-400 font-semibold flex flex-wrap justify-center gap-1">
              <span class="text-sm sm:text-base md:text-lg font-bold text-slate-900 dark:text-white">{{ googleAverageRating }}/5</span> <span class="hidden sm:inline">{{ currentLanguage === 'es' ? 'basado en' : 'based on' }}</span> <span class="sm:hidden">{{ currentLanguage === 'es' ? 'basado en' : 'based on' }}</span> {{ googleTotalReviews }}+ <span class="hidden sm:inline">{{ currentLanguage === 'es' ? 'opiniones' : 'reviews' }}</span> <span class="sm:hidden">{{ currentLanguage === 'es' ? 'opiniones' : 'reviews' }}</span>
            </span>
          </div>
        </div>

        <!-- Reviews Grid -->
        <div v-if="!reviewsLoading && displayedGoogleReviews.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          <div v-for="review in displayedGoogleReviews" :key="review.id" class="flex flex-col bg-white dark:bg-surface-dark p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 relative min-h-full">
            <span class="absolute top-3 right-3 sm:top-6 sm:right-6 text-slate-200 dark:text-slate-700 text-3xl sm:text-4xl md:text-5xl font-serif leading-none">"</span>

            <!-- Author Info -->
            <div class="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div :class="`flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-bold text-sm sm:text-lg dark:text-white ${getReviewAvatarColor(review.author)}`">
                {{ getReviewInitials(review.author) }}
              </div>
              <div class="min-w-0 flex-1">
                <h4 class="font-bold text-slate-900 dark:text-white text-xs sm:text-sm truncate">{{ review.author }}</h4>
                <span class="text-xs text-slate-500 dark:text-slate-400 block">{{ formatReviewTime(review.publishTime) }}</span>
              </div>
            </div>

            <!-- Star Rating -->
            <div class="flex gap-0.5 mb-3 sm:mb-4">
              <span v-for="i in 5" :key="i" class="material-icons text-sm sm:text-base md:text-lg text-yellow-400">{{ i <= review.rating ? 'star' : 'star_border' }}</span>
            </div>

            <!-- Review Text -->
            <p class="text-slate-600 dark:text-slate-300 italic text-xs sm:text-sm leading-relaxed flex-grow">
              "{{ review.text }}"
            </p>
          </div>
        </div>

        <!-- Empty state -->
        <div v-else-if="!reviewsLoading && displayedGoogleReviews.length === 0" class="text-center py-8 sm:py-12">
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 px-4">
            {{ currentLanguage === 'es' ? 'No hay reseñas disponibles en este momento.' : 'No reviews available at this time.' }}
          </p>
        </div>

        <!-- View all reviews link -->
        <div v-if="displayedGoogleReviews.length > 0" class="mt-6 sm:mt-10 text-center px-4">
          <a class="inline-flex items-center gap-1 sm:gap-2 text-primary dark:text-brand-yellow font-bold hover:underline text-xs sm:text-sm md:text-base" href="https://www.google.com/maps/place/Quitus+Rent+a+Car" target="_blank" rel="noopener noreferrer">
            {{ t('home.all_testimonials') }} <span class="material-icons text-xs sm:text-sm">open_in_new</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Features Icons Section -->
    <section class="py-16 bg-white dark:bg-background-dark">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div class="p-6">
            <div class="w-20 h-20 bg-primary/10 dark:bg-slate-800 text-primary dark:text-brand-yellow rounded-full flex items-center justify-center mx-auto mb-6 transition hover:scale-110 duration-300">
              <span class="material-icons text-4xl">verified_user</span>
            </div>
            <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">{{ currentLanguage === 'es' ? 'Seguridad Garantizada' : 'Guaranteed Safety' }}</h3>
            <p class="text-slate-600 dark:text-slate-400 px-4">{{ currentLanguage === 'es' ? 'Todos nuestros vehículos cuentan con seguro completo y rastreo satelital las 24 horas.' : 'All our vehicles have complete insurance and 24-hour satellite tracking.' }}</p>
          </div>
          <div class="p-6">
            <div class="w-20 h-20 bg-primary/10 dark:bg-slate-800 text-primary dark:text-brand-yellow rounded-full flex items-center justify-center mx-auto mb-6 transition hover:scale-110 duration-300">
              <span class="material-icons text-4xl">support_agent</span>
            </div>
            <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">{{ currentLanguage === 'es' ? 'Soporte 24/7' : '24/7 Support' }}</h3>
            <p class="text-slate-600 dark:text-slate-400 px-4">{{ currentLanguage === 'es' ? 'Estamos contigo en cada kilómetro. Asistencia en carretera inmediata a cualquier hora.' : 'We are with you every kilometer. Immediate roadside assistance anytime.' }}</p>
          </div>
          <div class="p-6">
            <div class="w-20 h-20 bg-primary/10 dark:bg-slate-800 text-primary dark:text-brand-yellow rounded-full flex items-center justify-center mx-auto mb-6 transition hover:scale-110 duration-300">
              <span class="material-icons text-4xl">price_check</span>
            </div>
            <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">{{ currentLanguage === 'es' ? 'Mejores Precios' : 'Best Prices' }}</h3>
            <p class="text-slate-600 dark:text-slate-400 px-4">{{ currentLanguage === 'es' ? 'Tarifas transparentes sin cargos ocultos. Garantizamos la mejor relación calidad-precio.' : 'Transparent rates with no hidden charges. We guarantee the best value for money.' }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted } from 'vue'

definePageMeta({
  layout: 'default'
})

// Language support
const { currentLanguage, t } = useLanguage()

const { saveSearchParams, enrichVehicle } = useReservation()
const { getValidationError } = useTimeValidation()
const {
  displayedReviews,
  averageRating: googleAverageRating,
  totalReviews: totalReviewsCount,
  loading: reviewsLoading,
  fetchReviews,
  formatRelativeTime,
  getInitials,
  getAvatarColor
} = useGooglePlaceReviews()

// Configuración de Google Places
const GOOGLE_PLACE_ID = 'ChIJ2wz-ObOa1ZERvRzOwKHhmd4' // Nazcar Rent a Car
const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''

useHead({
  title: 'Inicio - Quitus Rent a Car',
  meta: [
    {
      name: 'description',
      content: 'Renta de vehículos en Ecuador - Precios transparentes, flota moderna y soporte 24/7'
    }
  ]
})

const searchForm = ref({
  pickupLocation: '',
  dropoffLocation: '',
  pickupDate: '',
  pickupTime: '',
  dropoffDate: '',
  dropoffTime: ''
})

const pickupTimeError = ref('')
const pickupDateError = ref('')
const dropoffDateError = ref('')

// Hero Carousel Images
const heroImages = ref([
  {
    title: 'Viajes por el Mar',
    url: 'https://apiquitus.wappiad.com/uploads/traveling_with_off_road_car_3223093d24.jpg'
  },
  {
    title: 'Aventuras en Carretera',
    url: 'https://apiquitus.wappiad.com/uploads/Gemini_Generated_Image_rpnl2irpnl2irpnl_39f009e3c8.png'
  },
  {
    title: 'Viajes Épicos',
    url: 'https://apiquitus.wappiad.com/uploads/couple_summer_having_relaxing_picnic_day_together_15b60b2a9e.jpg'
  }
])

const currentImageIndex = ref(0)
let carouselInterval: NodeJS.Timeout | null = null

// Debug carousel
const debugCarousel = () => {
  console.log('Carousel Debug:')
  console.log('Current Index:', currentImageIndex.value)
  console.log('Total Images:', heroImages.value.length)
  console.log('Current Image URL:', heroImages.value[currentImageIndex.value]?.url)
}

// Handle image loading errors
const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  console.error('Error loading image:', img.src)
  console.log('Attempting to load next image...')
}

// Get today's date in YYYY-MM-DD format for min attribute
// Fixed for iOS Safari timezone issues
const today = computed(() => {
  // Use Ecuador timezone (UTC-5) for consistency
  const now = new Date()
  const ecuadorTime = new Date(now.getTime() + (now.getTimezoneOffset() * 60000) - (5 * 60 * 60000))

  const year = ecuadorTime.getFullYear()
  const month = String(ecuadorTime.getMonth() + 1).padStart(2, '0')
  const day = String(ecuadorTime.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
})

// Get current time in Ecuador timezone (UTC-5)
const currentTimeEcuador = computed(() => {
  // Create a date with Ecuador timezone offset (UTC-5)
  const now = new Date()
  const ecuadorTime = new Date(now.getTime() + (now.getTimezoneOffset() * 60000) - (5 * 60 * 60000))

  const hours = String(ecuadorTime.getHours()).padStart(2, '0')
  const minutes = String(ecuadorTime.getMinutes()).padStart(2, '0')
  return `${hours}:${minutes}`
})

// Minimum pickup time (current time in Ecuador)
const minPickupTime = computed(() => {
  if (searchForm.value.pickupDate === today.value) {
    return currentTimeEcuador.value
  }
  return '00:00'
})

// Category carousels
const suvVehicles = ref<any[]>([])
const luxuryVehicles = ref<any[]>([])
const suvCarouselIndex = ref(0)
const luxuryCarouselIndex = ref(0)

const config = useRuntimeConfig()

// Computed for displayed vehicles (3 per row)
const displayedSuvVehicles = computed(() => {
  if (suvVehicles.value.length === 0) return []
  const items: any[] = []
  for (let i = 0; i < 3 && i < suvVehicles.value.length; i++) {
    items.push(suvVehicles.value[(suvCarouselIndex.value + i) % suvVehicles.value.length])
  }
  return items
})

const displayedLuxuryVehicles = computed(() => {
  if (luxuryVehicles.value.length === 0) return []
  const items: any[] = []
  for (let i = 0; i < 3 && i < luxuryVehicles.value.length; i++) {
    items.push(luxuryVehicles.value[(luxuryCarouselIndex.value + i) % luxuryVehicles.value.length])
  }
  return items
})

// Google Reviews computed properties
const googleTotalReviews = computed(() => totalReviewsCount.value || 0)
const displayedGoogleReviews = computed(() => displayedReviews.value)

const getVehicleImage = (vehicle: any) => {
  // Use actual image from Strapi
  if (vehicle.imagen?.url) {
    const url = vehicle.imagen.url
    // If URL starts with /, prepend apiBase. Otherwise use as-is (full URL)
    if (url.startsWith('/')) {
      return `${config.public.apiBase}${url}`
    }
    return url
  }
  // Fallback to simple placeholder
  return 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23e0e0e0" width="200" height="200"/%3E%3C/svg%3E'
}

// Google Reviews helper functions
const getReviewInitials = (name: string): string => {
  return getInitials(name)
}

const getReviewAvatarColor = (name: string): string => {
  return getAvatarColor(name)
}

const formatReviewTime = (dateString: string): string => {
  return formatRelativeTime(dateString, currentLanguage.value === 'es' ? 'es' : 'en')
}

// Validar hora de retiro
const validatePickupTimeInput = () => {
  if (searchForm.value.pickupDate === today.value && searchForm.value.pickupTime) {
    if (searchForm.value.pickupTime < currentTimeEcuador.value) {
      pickupTimeError.value = getValidationError(currentTimeEcuador.value, searchForm.value.pickupTime)
    } else {
      pickupTimeError.value = ''
    }
  } else {
    pickupTimeError.value = ''
  }
}

// Handle pickup date validation from DatePickerCustom component
const handlePickupDateValidate = () => {
  if (searchForm.value.pickupDate && searchForm.value.pickupDate < today.value) {
    // Show error message
    pickupDateError.value = currentLanguage.value === 'es'
      ? 'No puedes seleccionar una fecha anterior a hoy'
      : 'You cannot select a date before today'
    // Force it back to today
    searchForm.value.pickupDate = today.value
    console.warn('⚠️ iOS Safari: Attempted to select past date, resetting to today')
  } else {
    pickupDateError.value = ''
  }

  // Clear dropoff date error if pickup date is now valid
  if (searchForm.value.dropoffDate && searchForm.value.dropoffDate >= searchForm.value.pickupDate) {
    dropoffDateError.value = ''
  }

  validatePickupTimeInput()
}

// Handle dropoff date validation from DatePickerCustom component
const handleDropoffDateValidate = () => {
  if (!searchForm.value.pickupDate) {
    dropoffDateError.value = currentLanguage.value === 'es'
      ? 'Selecciona primero la fecha de retiro'
      : 'Please select pickup date first'
    return
  }

  if (searchForm.value.dropoffDate && searchForm.value.dropoffDate < searchForm.value.pickupDate) {
    // Show error message
    dropoffDateError.value = currentLanguage.value === 'es'
      ? 'La fecha de entrega debe ser igual o posterior a la de retiro'
      : 'Dropoff date must be after or equal to pickup date'
    // Force it to be at least the pickup date
    searchForm.value.dropoffDate = searchForm.value.pickupDate
    console.warn('⚠️ iOS Safari: Dropoff date before pickup, resetting')
  } else {
    dropoffDateError.value = ''
  }
}

// Watch for pickup date changes to enforce minimum date and update error state
watch(() => searchForm.value.pickupDate, () => {
  handlePickupDateValidate()
}, { immediate: false })

// Watch for dropoff date changes to enforce minimum date and update error state
watch(() => searchForm.value.dropoffDate, () => {
  handleDropoffDateValidate()
}, { immediate: false })

// Manejar evento invalid del navegador
const handlePickupTimeInvalid = (event: Event) => {
  const input = event.target as HTMLInputElement

  if (searchForm.value.pickupDate === today.value && input.value < currentTimeEcuador.value) {
    pickupTimeError.value = getValidationError(currentTimeEcuador.value, input.value)
    event.preventDefault()
  }
}

const searchVehicles = async () => {
  if (!searchForm.value.pickupLocation || !searchForm.value.dropoffLocation ||
      !searchForm.value.pickupDate || !searchForm.value.dropoffDate ||
      !searchForm.value.pickupTime || !searchForm.value.dropoffTime) {
    alert('Por favor completa todos los campos')
    return
  }

  // Validate that pickup time is not in the past (if same day)
  if (searchForm.value.pickupDate === today.value && searchForm.value.pickupTime < currentTimeEcuador.value) {
    alert('La hora de retiro no puede ser anterior a la hora actual')
    return
  }

  // Validate that dropoff is after pickup
  const pickupDateTime = new Date(`${searchForm.value.pickupDate}T${searchForm.value.pickupTime}`)
  const dropoffDateTime = new Date(`${searchForm.value.dropoffDate}T${searchForm.value.dropoffTime}`)

  if (dropoffDateTime <= pickupDateTime) {
    alert('La fecha y hora de entrega debe ser posterior a la de retiro')
    return
  }

  // Calculate rental days considering hours
  const timeDiffMs = dropoffDateTime.getTime() - pickupDateTime.getTime()
  const daysDiff = Math.floor(timeDiffMs / (1000 * 60 * 60 * 24))
  const hoursDiff = Math.floor((timeDiffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))

  // If there's any remaining time after full days, add 1 day
  const rentalDays = hoursDiff > 0 ? daysDiff + 1 : Math.max(daysDiff, 1)

  // Add rental days to search form for reference
  const enrichedSearchForm = {
    ...searchForm.value,
    rentalDays: rentalDays
  }

  console.log('Saving search form to sessionStorage:', enrichedSearchForm)
  const { saveSearchParams } = useReservation()
  saveSearchParams(enrichedSearchForm)

  // Verify it was saved
  const saved = sessionStorage.getItem('searchParams')
  console.log('Verified saved in sessionStorage:', saved)

  await navigateTo('/vehiculos')
}

onMounted(async () => {
  // Debug: Log carousel info
  console.log('Hero Carousel Mounted')
  console.log('Total images:', heroImages.value.length)
  console.log('Images:', heroImages.value)

  // Preload all carousel images
  const preloadImages = async () => {
    for (const image of heroImages.value) {
      try {
        const img = new Image()
        img.src = image.url
        await new Promise((resolve, reject) => {
          img.onload = resolve
          img.onerror = reject
        })
        console.log('Image preloaded:', image.url)
      } catch (error) {
        console.error('Failed to preload image:', image.url, error)
      }
    }
  }

  // Preload images and start carousel
  await preloadImages()

  // Start carousel auto-rotation (change image every 6 seconds)
  if (heroImages.value.length > 1) {
    carouselInterval = setInterval(() => {
      currentImageIndex.value = (currentImageIndex.value + 1) % heroImages.value.length
      console.log('Carousel rotated to index:', currentImageIndex.value)
    }, 6000)
  }

  try {
    const url = `${config.public.apiBase}/api/vehiculos?populate=imagen`
    console.log('Fetching featured vehicles from:', url)

    const response = await fetch(url)
    if (!response.ok) {
      console.error('API Error:', response.status, response.statusText)
      return
    }

    const json = await response.json()
    console.log('API Response:', json)

    // Handle both formats: direct array or { data: [...] }
    let vehiclesData = Array.isArray(json) ? json : (json.data || [])
    console.log('Vehicles data:', vehiclesData)

    if (!Array.isArray(vehiclesData)) {
      console.error('Expected array, got:', typeof vehiclesData)
      return
    }

    // Log first vehicle structure for debugging
    if (vehiclesData.length > 0) {
      console.log('First vehicle:', vehiclesData[0])
    }

    const enrichedVehicles = vehiclesData.map(enrichVehicle)

    // Log enriched first vehicle to verify category was assigned
    if (enrichedVehicles.length > 0) {
      console.log('Enriched first vehicle:', enrichedVehicles[0])
    }

    // Filter by category: SUV and LUJO
    suvVehicles.value = enrichedVehicles.filter((v: any) => v.categoria === 'SUV')
    luxuryVehicles.value = enrichedVehicles.filter((v: any) => v.categoria === 'LUJO')

    console.log('SUV vehicles loaded:', suvVehicles.value.length)
    console.log('Luxury vehicles loaded:', luxuryVehicles.value.length)
  } catch (error) {
    console.error('Error fetching featured vehicles:', error)
  }

  // Fetch Google Reviews
  try {
    console.log('Fetching Google reviews...')
    // If API key is configured, use it. Otherwise, backend will return sample reviews
    const apiKey = GOOGLE_API_KEY || ''
    await fetchReviews(GOOGLE_PLACE_ID, apiKey)
  } catch (error) {
    console.error('Error fetching Google reviews:', error)
  }
})

// Clean up carousel interval on component unmount
onUnmounted(() => {
  if (carouselInterval) {
    clearInterval(carouselInterval)
  }
})
</script>

<style scoped>
.hero-pattern {
  background-image: url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E');
}

/* Fade transition for carousel images */
.fade-enter-active {
  transition: opacity 1s ease-in-out;
}

.fade-leave-active {
  transition: opacity 1s ease-in-out;
}

.fade-enter-from {
  opacity: 0;
}

.fade-leave-to {
  opacity: 0;
}

.fade-enter-to {
  opacity: 1;
}

.fade-leave-from {
  opacity: 1;
}

/* Improve image loading */
img {
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

/* Ensure hero text is always centered */
h1 {
  text-align: center !important;
}

p {
  text-align: center !important;
}

/* Material Icons for carousel controls */
.material-icons {
  font-size: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>

<template>
  <nav class="bg-surface-light dark:bg-surface-dark shadow-md sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-20 items-center">
        <!-- Logo -->
        <div class="flex-shrink-0 flex items-center">
          <NuxtLink to="/">
            <img
              alt="Quitus Rent a Car Logo"
              class="h-14 w-auto hover:opacity-80 transition"
              src="/logo-quitus.png"
            />
          </NuxtLink>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex space-x-6 items-center flex-1 justify-center ml-8">
          <NuxtLink
            to="/"
            :class="[
              'transition',
              isActive('/')
                ? 'text-primary dark:text-blue-300 font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-blue-300'
            ]"
          >
            {{ t('nav.inicio') }}
          </NuxtLink>
          <NuxtLink
            to="/nosotros"
            :class="[
              'transition',
              isActive('/nosotros')
                ? 'text-primary dark:text-blue-300 font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-blue-300'
            ]"
          >
            {{ t('nav.nosotros') }}
          </NuxtLink>
          <NuxtLink
            to="/vehiculos"
            :class="[
              'transition',
              isActive('/vehiculos')
                ? 'text-primary dark:text-blue-300 font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-blue-300'
            ]"
          >
            {{ t('nav.vehiculos') }}
          </NuxtLink>
          <NuxtLink
            to="/ofertas"
            :class="[
              'transition',
              isActive('/ofertas')
                ? 'text-primary dark:text-blue-300 font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-blue-300'
            ]"
          >
            {{ t('nav.ofertas') }}
          </NuxtLink>
          <NuxtLink
            to="/blog"
            :class="[
              'transition',
              isActive('/blog')
                ? 'text-primary dark:text-blue-300 font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-blue-300'
            ]"
          >
            {{ t('nav.blog') }}
          </NuxtLink>
          <NuxtLink
            to="/contacto"
            :class="[
              'transition',
              isActive('/contacto')
                ? 'text-primary dark:text-blue-300 font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-blue-300'
            ]"
          >
            {{ t('nav.contacto') }}
          </NuxtLink>
        </div>

        <!-- Right Side Actions -->
        <div class="hidden md:flex space-x-4 items-center">
          <!-- Language Selector -->
          <div class="flex items-center space-x-2 border-l border-slate-200 dark:border-slate-600 pl-4">
            <button
              @click="setLanguage('es')"
              :class="[
                'flex items-center gap-1 font-medium text-sm transition',
                currentLanguage === 'es'
                  ? 'text-slate-700 dark:text-slate-200'
                  : 'text-slate-400 hover:text-primary dark:hover:text-white'
              ]"
              title="Español"
            >
              <span class="text-lg">🇪🇸</span> ES
            </button>
            <span class="text-slate-300">|</span>
            <button
              @click="setLanguage('en')"
              :class="[
                'flex items-center gap-1 font-medium text-sm transition',
                currentLanguage === 'en'
                  ? 'text-slate-700 dark:text-slate-200'
                  : 'text-slate-400 hover:text-primary dark:hover:text-white'
              ]"
              title="English"
            >
              <span class="text-lg" :class="{ 'grayscale opacity-70': currentLanguage !== 'en' }">🇺🇸</span> EN
            </button>
          </div>

          <!-- Dark Mode Toggle 
          <button
            @click="toggleDarkMode"
            class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 transition"
          >
            <svg v-if="!isDark" class="w-6 h-6 text-slate-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
            <svg v-else class="w-6 h-6 text-slate-300" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1h3a1 1 0 110 2h-3a1 1 0 01-1-1zm0 5a4 4 0 100 8 4 4 0 000-8zm0 2a2 2 0 110 4 2 2 0 010-4zm6-8a1 1 0 100 2h1a1 1 0 000-2h-1zm0 8a1 1 0 100 2h1a1 1 0 100-2h-1zM3 10a1 1 0 100 2h1a1 1 0 100-2H3z" clip-rule="evenodd" />
            </svg>
          </button>
-->
          <!-- Auth Buttons 
          <NuxtLink
            to="/registro"
            class="hidden sm:inline-block bg-brand-yellow hover:bg-yellow-300 text-primary px-5 py-2 rounded-full font-bold transition shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Registrarse
          </NuxtLink>
          -->
          <NuxtLink
            to="/login"
            class="bg-brand-yellow hover:bg-yellow-300 text-primary px-5 py-2 rounded-full font-bold transition shadow-md hover:shadow-lg flex items-center gap-2 transform hover:-translate-y-0.5"
          >
            <span class="material-icons text-sm">login</span>
            <span class="hidden sm:inline">{{ t('nav.login') }}</span>
          </NuxtLink>
        </div>

        <!-- Mobile Menu Button -->
        <div class="md:hidden flex items-center gap-4">
          <button
            @click="toggleDarkMode"
            class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 transition"
          >
            <svg v-if="!isDark" class="w-6 h-6 text-slate-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
            <svg v-else class="w-6 h-6 text-slate-300" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1h3a1 1 0 110 2h-3a1 1 0 01-1-1zm0 5a4 4 0 100 8 4 4 0 000-8zm0 2a2 2 0 110 4 2 2 0 010-4zm6-8a1 1 0 100 2h1a1 1 0 000-2h-1zm0 8a1 1 0 100 2h1a1 1 0 100-2h-1zM3 10a1 1 0 100 2h1a1 1 0 100-2H3z" clip-rule="evenodd" />
            </svg>
          </button>
          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="text-slate-600 dark:text-slate-300 hover:text-primary focus:outline-none"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="transform opacity-0 scale-95"
        enter-to-class="transform opacity-100 scale-100"
        leave-active-class="transition duration-100 ease-in"
        leave-from-class="transform opacity-100 scale-100"
        leave-to-class="transform opacity-0 scale-95"
      >
        <div v-if="mobileMenuOpen" class="md:hidden pb-4">
          <NuxtLink
            to="/"
            :class="[
              'block px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded transition',
              isActive('/')
                ? 'text-primary dark:text-blue-300 font-bold'
                : 'text-slate-600 dark:text-slate-300'
            ]"
            @click="mobileMenuOpen = false"
          >
            {{ t('nav.inicio') }}
          </NuxtLink>
          <NuxtLink
            to="/nosotros"
            :class="[
              'block px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded transition',
              isActive('/nosotros')
                ? 'text-primary dark:text-blue-300 font-bold'
                : 'text-slate-600 dark:text-slate-300'
            ]"
            @click="mobileMenuOpen = false"
          >
            {{ t('nav.nosotros') }}
          </NuxtLink>
          <NuxtLink
            to="/vehiculos"
            :class="[
              'block px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded transition',
              isActive('/vehiculos')
                ? 'text-primary dark:text-blue-300 font-bold'
                : 'text-slate-600 dark:text-slate-300'
            ]"
            @click="mobileMenuOpen = false"
          >
            {{ t('nav.vehiculos') }}
          </NuxtLink>
          <NuxtLink
            to="/ofertas"
            :class="[
              'block px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded transition',
              isActive('/ofertas')
                ? 'text-primary dark:text-blue-300 font-bold'
                : 'text-slate-600 dark:text-slate-300'
            ]"
            @click="mobileMenuOpen = false"
          >
            {{ t('nav.ofertas') }}
          </NuxtLink>
          <NuxtLink
            to="/blog"
            :class="[
              'block px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded transition',
              isActive('/blog')
                ? 'text-primary dark:text-blue-300 font-bold'
                : 'text-slate-600 dark:text-slate-300'
            ]"
            @click="mobileMenuOpen = false"
          >
            {{ t('nav.blog') }}
          </NuxtLink>
          <NuxtLink
            to="/contacto"
            :class="[
              'block px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded transition',
              isActive('/contacto')
                ? 'text-primary dark:text-blue-300 font-bold'
                : 'text-slate-600 dark:text-slate-300'
            ]"
            @click="mobileMenuOpen = false"
          >
            {{ t('nav.contacto') }}
          </NuxtLink>
          <div class="border-t border-slate-200 dark:border-slate-600 my-2 pt-2">
            <NuxtLink
              to="/login"
              class="block px-4 py-2 bg-brand-yellow text-primary font-bold rounded hover:bg-yellow-300 transition"
              @click="mobileMenuOpen = false"
            >
              {{ t('nav.login') }}
            </NuxtLink>
             <!-- Registrarse Movil 
            <NuxtLink
              to="/registro"
              class="block px-4 py-2 text-primary dark:text-blue-300 font-semibold mt-2"
              @click="mobileMenuOpen = false"
            >
              Registrarse
            </NuxtLink>
            -->
          </div>
        </div>
      </transition>
    </div>
  </nav>
</template>

<script setup lang="ts">
const mobileMenuOpen = ref(false)
const isDark = ref(false)
const route = useRoute()

// Use the language composable
const { currentLanguage, setLanguage, t } = useLanguage()

// Check if current route matches the given path
const isActive = (path: string): boolean => {
  if (path === '/') {
    return route.path === '/'
  }
  return route.path.startsWith(path)
}

const toggleDarkMode = () => {
  isDark.value = !isDark.value
  if (process.client) {
    document.documentElement.classList.toggle('dark', isDark.value)
    localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
  }
}

onMounted(() => {
  if (process.client) {
    const savedTheme = localStorage.getItem('theme')
    isDark.value = savedTheme === 'dark' || document.documentElement.classList.contains('dark')
  }
})
</script>

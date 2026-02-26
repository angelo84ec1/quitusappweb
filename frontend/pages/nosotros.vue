<template>
  <div class="relative flex min-h-screen w-full flex-col overflow-x-hidden">
    <!-- Hero Section -->
    <section class="relative flex min-h-[500px] flex-col justify-center overflow-hidden bg-secondary dark:bg-slate-900">
      <div class="absolute inset-0 z-0 w-full h-full">
        <div class="absolute inset-0 bg-secondary/70 dark:bg-secondary/80 z-10"></div>
        <div class="w-full h-full bg-cover bg-center bg-no-repeat" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuBbDPFy3KkhhS5zbxtRhMQ00H29RD8429mteaDCvwCpEj4_t34aLbDrFJIZBUy19sK97M0DABHqh72ljwcnf6HBTYIjq4qhCubt4GvHOT6HGDYPbgD1pVPiiR201QodePUdRI6E8A6O49YtTfJWawQG_uXrmYRaQtFPuJMDduiyHL_ay0_tkEKj19qzjAzi8RfmLh2QCk5php8l5fi6XYzKBgYybYnunhCI7czLeFAPB76BX1zmFZTnHS_D1nwcfJafKACq3ZNCkuct");'></div>
      </div>
      <div class="relative z-20 max-w-7xl mx-auto flex flex-col items-center px-4 md:px-10 py-12 md:py-24 text-center">
        <div class="max-w-3xl flex flex-col gap-6 items-center">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 backdrop-blur-sm">
            <span class="w-2 h-2 rounded-full bg-primary"></span>
            <span class="text-[#fcfd2c] text-xs font-bold uppercase tracking-wider">{{ t('about.hero_badge') }}</span>
          </div>
          <h1 class="text-white text-4xl md:text-6xl font-black leading-tight tracking-tight">
            {{ t('about.hero_title_1') }}<br/>
            <span class="text-[#fcfd2c]">{{ t('about.hero_title_2') }}</span>
          </h1>
          <p class="text-gray-200 text-lg md:text-xl font-normal leading-relaxed max-w-2xl mx-auto">
            {{ t('about.hero_description') }}
          </p>
        </div>
      </div>
    </section>

    <!-- Our Story Section -->
    <section class="bg-background-light dark:bg-background-dark py-16 md:py-24 px-4 md:px-10">
      <div class="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div class="flex flex-col gap-6">
          <h2 class="text-secondary dark:text-white text-3xl md:text-4xl font-bold leading-tight">{{ t('about.story_title') }}</h2>
          <div class="w-20 h-1.5 bg-primary rounded-full"></div>
          <div class="flex flex-col gap-4 text-gray-600 dark:text-gray-300 text-base leading-relaxed">
            <p>{{ t('about.story_p1') }}</p>
            <p>{{ t('about.story_p2') }}</p>
            <p>{{ t('about.story_p3') }}</p>
          </div>
          <div class="flex items-center gap-8 mt-4">
            <div class="flex flex-col">
              <span class="text-3xl font-black text-secondary dark:text-white">10+</span>
              <span class="text-sm font-medium text-gray-500">{{ t('about.experience') }}</span>
            </div>
            <div class="w-px h-12 bg-gray-200 dark:bg-gray-700"></div>
            <div class="flex flex-col">
              <span class="text-3xl font-black text-secondary dark:text-white">5k+</span>
              <span class="text-sm font-medium text-gray-500">{{ t('about.happy_clients') }}</span>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-xl bg-cover bg-center" :style="{ backgroundImage: 'url(images/page-nosotros.png)' }">
          </div>
          <div class="absolute -bottom-6 -left-6 bg-primary p-6 rounded-xl shadow-lg hidden md:block max-w-[240px]">
            <p class="text-[#ffffff] font-bold text-lg leading-tight">{{ t('about.quote') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Identity Section -->
    <section class="bg-gray-50 dark:bg-[#232323] py-20 px-4 md:px-10">
      <div class="max-w-[1100px] mx-auto flex flex-col gap-12">
        <div class="text-center max-w-2xl mx-auto">
          <h2 class="text-secondary dark:text-white text-3xl font-bold mb-4">{{ t('about.identity_title') }}</h2>
          <p class="text-gray-500 dark:text-gray-400">{{ t('about.identity_description') }}</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- Mission Card -->
          <div class="bg-white dark:bg-[#2c2c2c] p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow flex flex-col items-start gap-4 group">
            <div class="size-14 bg-secondary/10 dark:bg-secondary/30 rounded-full flex items-center justify-center text-secondary dark:text-primary group-hover:bg-primary group-hover:text-secondary transition-colors">
              <span class="material-icons text-[32px]">flag</span>
            </div>
            <div>
              <h3 class="text-xl font-bold text-secondary dark:text-white mb-2">{{ t('about.mission_title') }}</h3>
              <p class="text-gray-600 dark:text-gray-300 leading-relaxed">{{ t('about.mission_desc') }}</p>
            </div>
          </div>

          <!-- Vision Card -->
          <div class="bg-white dark:bg-[#2c2c2c] p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow flex flex-col items-start gap-4 group">
            <div class="size-14 bg-secondary/10 dark:bg-secondary/30 rounded-full flex items-center justify-center text-secondary dark:text-primary group-hover:bg-primary group-hover:text-secondary transition-colors">
              <span class="material-icons text-[32px]">visibility</span>
            </div>
            <div>
              <h3 class="text-xl font-bold text-secondary dark:text-white mb-2">{{ t('about.vision_title') }}</h3>
              <p class="text-gray-600 dark:text-gray-300 leading-relaxed">{{ t('about.vision_desc') }}</p>
            </div>
          </div>

          <!-- Values Card -->
          <div class="bg-white dark:bg-[#2c2c2c] p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow flex flex-col items-start gap-4 group">
            <div class="size-14 bg-secondary/10 dark:bg-secondary/30 rounded-full flex items-center justify-center text-secondary dark:text-primary group-hover:bg-primary group-hover:text-secondary transition-colors">
              <span class="material-icons text-[32px]">favorite</span>
            </div>
            <div>
              <h3 class="text-xl font-bold text-secondary dark:text-white mb-2">{{ t('about.values_title') }}</h3>
              <p class="text-gray-600 dark:text-gray-300 leading-relaxed">{{ t('about.values_desc') }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>



    <!-- Testimonials Section -->
    <section class="bg-secondary dark:bg-slate-900 py-20 px-4 md:px-10 text-white">
      <div class="max-w-[960px] mx-auto text-center mb-12">
        <h2 class="text-3xl font-bold mb-4">{{ t('about.testimonials_title') }}</h2>
        <p class="text-gray-300">{{ t('about.testimonials_subtitle') }}</p>
      </div>
      <div class="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Testimonial 1 -->
        <div class="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/10">
          <div class="flex gap-1 text-primary mb-4">
            <span class="material-icons text-sm">star</span>
            <span class="material-icons text-sm">star</span>
            <span class="material-icons text-sm">star</span>
            <span class="material-icons text-sm">star</span>
            <span class="material-icons text-sm">star</span>
          </div>
          <p class="text-gray-200 mb-6 italic">{{ t('about.testimonial_1') }}</p>
          <div class="flex items-center gap-3">
            <div class="size-10 rounded-full bg-gray-300 bg-cover bg-center" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuBGMqMGz43stFvlW6ACadrZW1FDbTc_MiUSRDwFl6pP1Z6ZuVFL7DLzxnCyLsEy6izU2W4J_FIuoU1Ng9wKVRdD6lUnsWgV0dLz00KeHBB5Ugbao-wM7PJcFcZeJ7cg3C8q0gvvPmK7y5IeLPznvu3nhhfcvTgmoBlwM2jiOOvYWcd5eZCflkyV4yo5iluDCB9kTMxIkeWFjpQBtoSxtENwrI1eBQ-FPvybUeBKYoYVSvaJ1gG22pCNrPVtehaLOHIeOnqhqwUzlBpU");'></div>
            <div>
              <h4 class="font-bold text-sm">{{ t('about.testimonial_1_author') }}</h4>
              <span class="text-xs text-gray-400">{{ t('about.testimonial_1_type') }}</span>
            </div>
          </div>
        </div>

        <!-- Testimonial 2 -->
        <div class="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/10">
          <div class="flex gap-1 text-primary mb-4">
            <span class="material-icons text-sm">star</span>
            <span class="material-icons text-sm">star</span>
            <span class="material-icons text-sm">star</span>
            <span class="material-icons text-sm">star</span>
            <span class="material-icons text-sm">star</span>
          </div>
          <p class="text-gray-200 mb-6 italic">{{ t('about.testimonial_2') }}</p>
          <div class="flex items-center gap-3">
            <div class="size-10 rounded-full bg-gray-300 bg-cover bg-center" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuCxHmjgQLZYzL7WLuITQiVrDpzBFonK41_0cUZ8UUUAcl5HQNjH0zk5GPqgSFq-_5EvDPOsh3C9gvGblx_ywRctqHy3xbdfeo4_zv-Lou6WO0uvGXR7BQ27NQLa6xBIjAJRiPQFnjyYFfHDNUJl1fRdegz_iplmptklyYXLJxV9zohQJzcqAQ_mM-vwOWyoE72kSRPKA_WCwmokA3L3rWqHKr5WsAVofa664wz83kKw02eG4x_tl_9l5ztUCEHZ9jn5gD3eHvKWmQIY");'></div>
            <div>
              <h4 class="font-bold text-sm">{{ t('about.testimonial_2_author') }}</h4>
              <span class="text-xs text-gray-400">{{ t('about.testimonial_2_type') }}</span>
            </div>
          </div>
        </div>

        <!-- Testimonial 3 -->
        <div class="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/10 hidden lg:block">
          <div class="flex gap-1 text-primary mb-4">
            <span class="material-icons text-sm">star</span>
            <span class="material-icons text-sm">star</span>
            <span class="material-icons text-sm">star</span>
            <span class="material-icons text-sm">star</span>
            <span class="material-icons text-sm">star</span>
          </div>
          <p class="text-gray-200 mb-6 italic">{{ t('about.testimonial_3') }}</p>
          <div class="flex items-center gap-3">
            <div class="size-10 rounded-full bg-gray-300 bg-cover bg-center" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuDkKoC8NTSGttSqDcmZGoqSfJbL2yF6GnLJInxYmsbLM5vGjwFU0B7C6mnHuMTCYwjNPz-LdgfH58DcAa7yA2QHbWdBBFTXa89UUVoCIZT494ap6KSGQ-Zo_c3H2QwHDfK90KWeDXvCfvqCCxcizTqAf4U1Mp3hiWElCKOW38PeLS9L5FOTc_zeCZIQzQRF16OGBpfkPWydri8jx0I_r9Xv4TDcGs8xfYe6kbyQluAvWv8oQqZoXRDE2AVDqTC22sx1bSaEkf7fVFwi");'></div>
            <div>
              <h4 class="font-bold text-sm">{{ t('about.testimonial_3_author') }}</h4>
              <span class="text-xs text-gray-400">{{ t('about.testimonial_3_type') }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 px-4 md:px-10 bg-background-light dark:bg-background-dark">
      <div class="max-w-[1100px] mx-auto bg-primary rounded-2xl p-8 md:p-16 text-center shadow-lg relative overflow-hidden">
        <div class="absolute -top-20 -right-20 size-64 bg-white/20 rounded-full blur-3xl"></div>
        <div class="relative z-10 flex flex-col items-center gap-6">
          <h2 class="text-[#ffffff] text-3xl md:text-5xl font-black leading-tight">{{ t('about.cta_title') }}</h2>
          <p class="text-[#ffffff] text-lg md:text-xl font-medium max-w-2xl">
            {{ t('about.cta_description') }}
          </p>
          <div class="flex flex-col sm:flex-row gap-4 mt-4">
            <button class="flex items-center justify-center gap-2 h-12 px-8 bg-secondary text-white rounded-lg font-bold text-base hover:bg-secondary/90 transition-colors shadow-md">
              {{ t('about.cta_button_fleet') }}
              <span class="material-icons text-sm">directions_car</span>
            </button>
            <button class="flex items-center justify-center gap-2 h-12 px-8 bg-white text-secondary rounded-lg font-bold text-base hover:bg-gray-50 transition-colors shadow-md">
              {{ t('about.cta_button_contact') }}
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default'
})

const { currentLanguage, t } = useLanguage()

useHead({
  title: currentLanguage.value === 'es' ? 'Nosotros - Quitus Rent a Car' : 'About Us - Quitus Rent a Car'
})
</script>

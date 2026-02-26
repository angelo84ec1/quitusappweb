<template>
  <div class="time-picker-wrapper">
    <!-- Input field that triggers the modal -->
    <div class="relative">
      <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
        {{ label }}
      </label>
      <button
        @click="isOpen = true"
        type="button"
        class="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-900 dark:text-slate-100 font-medium text-sm text-center hover:border-brand-yellow focus:border-brand-yellow focus:ring-brand-yellow transition-all duration-300 focus:outline-none focus:ring-1 shadow-sm"
      >
        {{ selectedTime || '-- : --' }}
      </button>
    </div>

    <!-- Modal Overlay -->
    <Teleport to="body">
      <transition name="modal">
        <div v-if="isOpen" class="fixed inset-0 z-50">
          <!-- Dark background overlay -->
          <div
            @click="isOpen = false"
            class="absolute inset-0 bg-black/50"
          />

          <!-- Modal Container -->
          <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-80">
            <div class="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden">
              <!-- Header -->
              <div class="bg-gradient-to-r from-primary to-primary/80 dark:from-slate-800 dark:to-slate-700 px-6 py-4">
                <h3 class="text-white font-bold text-lg">
                  {{ currentLanguage === 'es' ? 'Seleccionar hora' : 'Select time' }}
                </h3>
                <p class="text-white/80 text-sm mt-1">
                  {{ currentLanguage === 'es' ? 'Elige una hora disponible' : 'Choose an available time' }}
                </p>
              </div>

              <!-- Time Grid - 2 rows scrollable -->
              <div class="p-4">
                <div
                  ref="scrollContainer"
                  class="grid grid-cols-4 gap-2 max-h-40 overflow-y-auto pr-2"
                >
                  <button
                    v-for="time in availableTimes"
                    :key="time"
                    @click="selectTime(time)"
                    :disabled="isTimeDisabled(time)"
                    :class="{
                      'selected-time': selectedTime === time,
                      'disabled-time': isTimeDisabled(time),
                      'available-time': !isTimeDisabled(time) && selectedTime !== time
                    }"
                    class="time-button"
                    type="button"
                    :title="isTimeDisabled(time) ? (currentLanguage === 'es' ? 'Hora no disponible' : 'Time not available') : time"
                  >
                    <span class="flex items-center justify-center gap-1">
                      {{ time }}
                      <span v-if="isTimeDisabled(time)" class="material-icons text-xs">lock</span>
                    </span>
                  </button>
                </div>
              </div>

              <!-- Current time info -->
              <div v-if="isToday" class="bg-slate-50 dark:bg-slate-800 px-6 py-3 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-400">
                <span class="font-semibold text-primary dark:text-slate-300">{{ currentLanguage === 'es' ? 'Hora actual' : 'Current time' }}: <span class="text-primary dark:text-blue-400 font-bold">{{ currentTime }}</span></span>
              </div>

              <!-- Footer with action buttons -->
              <div class="flex gap-2 px-6 py-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                <button
                  @click="isOpen = false"
                  type="button"
                  class="flex-1 px-4 py-2 bg-slate-300 dark:bg-slate-700 text-slate-900 dark:text-white font-semibold rounded-lg hover:bg-slate-400 dark:hover:bg-slate-600 transition"
                >
                  {{ currentLanguage === 'es' ? 'Cancelar' : 'Cancel' }}
                </button>
                <button
                  @click="confirmSelection"
                  :disabled="!selectedTime"
                  type="button"
                  class="flex-1 px-4 py-2 bg-brand-yellow hover:bg-yellow-300 disabled:bg-gray-300 text-primary font-semibold rounded-lg transition"
                >
                  {{ currentLanguage === 'es' ? 'Aceptar' : 'Accept' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useLanguage } from '~/composables/useLanguage'

interface Props {
  modelValue: string
  label: string
  minTime?: string
  isToday?: boolean
  currentTime?: string
}

interface Emits {
  (e: 'update:modelValue', value: string): void
}

const props = withDefaults(defineProps<Props>(), {
  minTime: '00:00',
  isToday: false,
  currentTime: '00:00'
})

const emit = defineEmits<Emits>()
const { currentLanguage } = useLanguage()

const isOpen = ref(false)
const scrollContainer = ref<HTMLElement | null>(null)
const selectedTime = ref(props.modelValue)

// Generate all times from 00:00 to 23:30 in 30-minute intervals
const allTimes = computed(() => {
  const times: string[] = []
  for (let hour = 0; hour < 24; hour++) {
    for (let minute of [0, 30]) {
      const h = String(hour).padStart(2, '0')
      const m = String(minute).padStart(2, '0')
      times.push(`${h}:${m}`)
    }
  }
  return times
})

// Filter available times based on min time and if it's today
const availableTimes = computed(() => {
  if (!props.isToday) {
    return allTimes.value
  }

  // If it's today, filter times >= currentTime
  return allTimes.value.filter(time => time >= props.currentTime)
})

// Check if a time is disabled
const isTimeDisabled = (time: string): boolean => {
  if (!props.isToday) {
    return false
  }
  return time < props.currentTime
}

// Select a time
const selectTime = (time: string) => {
  if (!isTimeDisabled(time)) {
    selectedTime.value = time
  }
}

// Confirm selection and close modal
const confirmSelection = () => {
  if (selectedTime.value) {
    emit('update:modelValue', selectedTime.value)
    isOpen.value = false
  }
}

// Sync with parent value
watch(() => props.modelValue, (newValue) => {
  if (newValue) {
    selectedTime.value = newValue
  }
})

// Auto-scroll to available times when modal opens
watch(isOpen, (open) => {
  if (open && scrollContainer.value) {
    setTimeout(() => {
      // Scroll to first available time
      const firstAvailableButton = scrollContainer.value?.querySelector('.available-time') as HTMLElement
      if (firstAvailableButton) {
        firstAvailableButton.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      }
    }, 100)
  }
})
</script>

<style scoped>
.time-picker-wrapper {
  width: 100%;
}

.time-button {
  padding: 12px 8px;
  background-color: #f3f4f6;
  border: 2px solid transparent;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #374151;
}

.time-button.available-time:hover {
  background-color: #dbeafe;
  border-color: #fcfd2c;
  transform: scale(1.05);
}

.time-button.selected-time {
  background-color: #fcfd2c;
  color: #1f2937;
  border-color: #fcfd2c;
  box-shadow: 0 0 12px rgba(252, 253, 44, 0.6);
}

.time-button.disabled-time {
  background-color: #e5e7eb;
  color: #9ca3af;
  cursor: not-allowed;
  opacity: 1;
  border: 2px solid #d1d5db;
  pointer-events: none;
}

.time-button.disabled-time:hover {
  background-color: #e5e7eb;
  border-color: #d1d5db;
  transform: none;
  cursor: not-allowed;
}

/* Dark mode */
:deep(.dark) .time-button {
  background-color: #374151;
  color: #f3f4f6;
}

:deep(.dark) .time-button.available-time:hover {
  background-color: #475569;
  border-color: #fcfd2c;
}

:deep(.dark) .time-button.selected-time {
  background-color: #fcfd2c;
  color: #1f2937;
}

:deep(.dark) .time-button.disabled-time {
  background-color: #4b5563;
  color: #9ca3af;
  border-color: #374151;
  pointer-events: none;
}

/* Modal transition */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

/* Scrollbar styling */
.overflow-y-auto {
  scrollbar-width: thin;
  scrollbar-color: #fcfd2c #f3f4f6;
}

.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: #f3f4f6;
  border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background: #fcfd2c;
  border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
  background: #d97706;
}

:deep(.dark) .overflow-y-auto::-webkit-scrollbar-track {
  background: #374151;
}

:deep(.dark) .overflow-y-auto::-webkit-scrollbar-thumb {
  background: #fcfd2c;
}
</style>

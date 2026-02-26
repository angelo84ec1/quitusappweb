<template>
  <div class="time-picker-container">
    <div class="time-picker-label">
      <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
        {{ label }}
      </label>
      <div v-if="selectedTime" class="selected-time">
        {{ formatTimeDisplay(selectedTime) }}
      </div>
    </div>

    <!-- Time Picker Grid -->
    <div class="time-grid">
      <div class="time-info">
        <span class="text-xs text-slate-600 dark:text-slate-400">
          {{ currentLanguage === 'es' ? 'Horario de apertura' : 'Opening hours' }}:
          {{ currentLanguage === 'es' ? '12:00 AM - 12:00 AM' : '12:00 AM - 12:00 AM' }}
        </span>
      </div>

      <div class="time-buttons-grid">
        <button
          v-for="time in availableTimes"
          :key="time"
          @click="selectTime(time)"
          :disabled="isTimeDisabled(time)"
          :class="{
            'selected': selectedTime === time,
            'disabled': isTimeDisabled(time)
          }"
          class="time-button"
          type="button"
        >
          {{ time }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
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

const selectedTime = computed({
  get: () => props.modelValue,
  set: (value: string) => emit('update:modelValue', value)
})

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

// Format time for display (12-hour format for UI)
const formatTimeDisplay = (time: string): string => {
  if (!time) return ''

  const [hours, minutes] = time.split(':')
  const hour = parseInt(hours, 10)
  const ampm = hour >= 12 ? 'pm' : 'am'
  const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour)

  return `${displayHour}:${minutes} ${ampm}`
}
</script>

<style scoped>
.time-picker-container {
  width: 100%;
}

.time-picker-label {
  margin-bottom: 12px;
}

.selected-time {
  font-size: 14px;
  font-weight: 600;
  color: #f59e0b;
  margin-top: 4px;
}

.time-grid {
  background-color: white;
  border-radius: 12px;
  padding: 12px;
  border: 1px solid #e5e7eb;
  dark-background: #1f2937;
  dark-border: #4b5563;
}

.time-info {
  text-align: center;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e5e7eb;
}

.time-buttons-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.time-button {
  padding: 10px 8px;
  background-color: #f3f4f6;
  border: 2px solid transparent;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #374151;
}

.time-button:hover:not(.disabled) {
  background-color: #e5e7eb;
  border-color: #f59e0b;
}

.time-button.selected {
  background-color: #1f2937;
  color: white;
  border-color: #f59e0b;
  font-weight: 600;
}

.time-button.disabled {
  background-color: #f9fafb;
  color: #9ca3af;
  cursor: not-allowed;
  opacity: 0.5;
}

.time-button.disabled:hover {
  background-color: #f9fafb;
  border-color: transparent;
}

/* Dark mode support */
:deep(.dark) .time-button {
  background-color: #374151;
  color: #f3f4f6;
}

:deep(.dark) .time-button:hover:not(.disabled) {
  background-color: #4b5563;
}

:deep(.dark) .time-button.selected {
  background-color: #f59e0b;
  color: #1f2937;
}

:deep(.dark) .time-button.disabled {
  background-color: #1f2937;
  color: #6b7280;
}
</style>

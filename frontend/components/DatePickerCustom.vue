<template>
  <div class="w-full min-w-0">
    <label :for="id" class="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
      {{ label }}
    </label>

    <!-- Unified button for all devices -->
    <button
      @click.prevent="handleClick"
      type="button"
      :class="[
        'block w-full rounded-xl border-2 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-md focus:ring-2 focus:ring-brand-yellow text-xs sm:text-sm py-3 px-4 transition-colors duration-200 cursor-pointer font-medium text-left',
        errorMessage
          ? 'border-red-500 dark:border-red-500 focus:border-red-500'
          : 'border-slate-300 focus:border-brand-yellow'
      ]"
    >
      <span v-if="modelValue" class="font-semibold text-slate-900 dark:text-slate-100">{{ displayValue }}</span>
      <span v-else class="text-slate-500 dark:text-slate-400">Seleccionar fecha</span>
    </button>

    <!-- Hidden native date input -->
    <input
      ref="hiddenInput"
      :id="id"
      type="date"
      :value="modelValue"
      :min="minDate"
      :max="maxDate"
      class="hidden"
      @input="handleInput"
      @change="handleChange"
      @blur="handleBlur"
    />

    <!-- Modal Calendar for all devices -->
    <Teleport to="body">
      <transition name="modal">
        <div v-if="showModal" class="fixed inset-0 z-50">
          <!-- Dark background overlay -->
          <div
            @click="closeModal"
            class="absolute inset-0 bg-black/50"
          />

          <!-- Modal Container -->
          <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-96">
            <div class="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden">
              <!-- Header with month navigation -->
              <div class="bg-gradient-to-r from-primary to-primary/80 dark:from-slate-800 dark:to-slate-700 px-6 py-4">
                <div class="flex items-center justify-between mb-2">
                  <button
                    @click="previousMonth"
                    type="button"
                    class="text-white hover:bg-white/20 p-2 rounded transition"
                  >
                    <span class="material-icons">chevron_left</span>
                  </button>
                  <h3 class="text-white font-bold text-lg">
                    {{ monthYear }}
                  </h3>
                  <button
                    @click="nextMonth"
                    type="button"
                    class="text-white hover:bg-white/20 p-2 rounded transition"
                  >
                    <span class="material-icons">chevron_right</span>
                  </button>
                </div>
              </div>

              <!-- Calendar Grid -->
              <div class="p-6">
                <!-- Day labels -->
                <div class="grid grid-cols-7 gap-2 mb-2">
                  <div v-for="day in dayLabels" :key="day" class="text-center text-xs font-bold text-slate-500 dark:text-slate-400 py-2">
                    {{ day }}
                  </div>
                </div>

                <!-- Calendar days -->
                <div class="grid grid-cols-7 gap-2">
                  <button
                    v-for="day in calendarDays"
                    :key="`${day.date}-${day.isCurrentMonth}`"
                    @click="selectDate(day)"
                    type="button"
                    :disabled="!day.isCurrentMonth || day.isDisabled"
                    :class="[
                      'py-2 px-1 rounded-lg text-xs sm:text-sm font-medium transition',
                      !day.isCurrentMonth ? 'text-slate-300 dark:text-slate-600 cursor-default' :
                      day.isDisabled ? 'text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 cursor-not-allowed' :
                      day.isSelected ? 'bg-brand-yellow text-primary font-bold shadow-lg' :
                      day.isToday ? 'border-2 border-brand-yellow text-primary font-bold' :
                      'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700'
                    ]"
                  >
                    {{ day.day }}
                  </button>
                </div>
              </div>

              <!-- Footer with action buttons -->
              <div class="flex gap-2 px-6 py-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                <button
                  @click.prevent="closeModal"
                  type="button"
                  class="flex-1 px-4 py-3 bg-slate-300 dark:bg-slate-700 text-slate-900 dark:text-white font-semibold rounded-lg hover:bg-slate-400 dark:hover:bg-slate-600 transition active:bg-slate-500"
                >
                  Cancelar
                </button>
                <button
                  @click.prevent="confirmDate"
                  :disabled="!tempDate"
                  type="button"
                  :class="[
                    'flex-1 px-4 py-3 font-semibold rounded-lg transition',
                    tempDate
                      ? 'bg-brand-yellow hover:bg-yellow-300 text-primary active:bg-yellow-400 cursor-pointer'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  ]"
                >
                  Aceptar
                </button>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </Teleport>

    <p v-if="errorMessage" class="text-xs text-red-600 dark:text-red-400 mt-1 font-medium">
      {{ errorMessage }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

interface Props {
  modelValue: string
  label: string
  id: string
  minDate?: string
  maxDate?: string
  errorMessage?: string
}

interface Emits {
  (e: 'update:modelValue', value: string): void
  (e: 'validate'): void
}

interface CalendarDay {
  day: number
  date: string
  isCurrentMonth: boolean
  isSelected: boolean
  isToday: boolean
  isDisabled: boolean
}

const props = withDefaults(defineProps<Props>(), {
  minDate: '',
  maxDate: '',
  errorMessage: ''
})

const emit = defineEmits<Emits>()

const hiddenInput = ref<HTMLInputElement | null>(null)
const showModal = ref(false)
const tempDate = ref(props.modelValue)
const currentMonth = ref(new Date())
const dayLabels = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB']

// Format date for display
const displayValue = computed(() => {
  if (!props.modelValue) return ''
  const [year, month, day] = props.modelValue.split('-')
  return `${day}/${month}/${year}`
})

// Month and year display
const monthYear = computed(() => {
  const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
  return `${months[currentMonth.value.getMonth()]} ${currentMonth.value.getFullYear()}`
})

// Get today's date
const getToday = (): string => {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

// Generate calendar days
const calendarDays = computed((): CalendarDay[] => {
  const year = currentMonth.value.getFullYear()
  const month = currentMonth.value.getMonth()

  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const prevLastDay = new Date(year, month, 0)

  const firstDayOfWeek = firstDay.getDay()
  const lastDateOfMonth = lastDay.getDate()
  const prevLastDate = prevLastDay.getDate()

  const days: CalendarDay[] = []

  // Previous month days
  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    const day = prevLastDate - i
    days.push({
      day,
      date: '',
      isCurrentMonth: false,
      isSelected: false,
      isToday: false,
      isDisabled: false
    })
  }

  // Current month days
  const today = getToday()
  for (let day = 1; day <= lastDateOfMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    const isDisabled = isDateDisabled(dateStr)

    days.push({
      day,
      date: dateStr,
      isCurrentMonth: true,
      isSelected: dateStr === tempDate.value,
      isToday: dateStr === today,
      isDisabled
    })
  }

  // Next month days
  const totalCells = days.length
  const remainingCells = 42 - totalCells
  for (let day = 1; day <= remainingCells; day++) {
    days.push({
      day,
      date: '',
      isCurrentMonth: false,
      isSelected: false,
      isToday: false,
      isDisabled: false
    })
  }

  return days
})

// Check if date is disabled
const isDateDisabled = (date: string): boolean => {
  if (props.minDate && date < props.minDate) {
    return true
  }
  if (props.maxDate && date > props.maxDate) {
    return true
  }
  return false
}

// Handle click - show modal
const handleClick = () => {
  tempDate.value = props.modelValue
  currentMonth.value = props.modelValue
    ? new Date(props.modelValue + 'T00:00:00')
    : new Date()
  showModal.value = true
}

// Close modal
const closeModal = () => {
  showModal.value = false
}

// Select date from calendar
const selectDate = (day: CalendarDay) => {
  if (day.isCurrentMonth && !day.isDisabled) {
    tempDate.value = day.date
  }
}

// Previous month
const previousMonth = () => {
  currentMonth.value = new Date(currentMonth.value.getFullYear(), currentMonth.value.getMonth() - 1)
}

// Next month
const nextMonth = () => {
  currentMonth.value = new Date(currentMonth.value.getFullYear(), currentMonth.value.getMonth() + 1)
}

// Confirm date selection
const confirmDate = () => {
  if (!tempDate.value) {
    return
  }

  // Check against minDate
  if (props.minDate && tempDate.value < props.minDate) {
    return
  }

  // Check against maxDate
  if (props.maxDate && tempDate.value > props.maxDate) {
    return
  }

  // Emit the changes
  emit('update:modelValue', tempDate.value)
  emit('validate')

  // Close modal with small delay
  setTimeout(() => {
    closeModal()
  }, 50)
}

// Handle input event
const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  const newValue = target.value
  emit('update:modelValue', newValue)
}

// Handle change event
const handleChange = (event: Event) => {
  emit('validate')
}

// Handle blur event
const handleBlur = () => {
  emit('validate')
}

onMounted(() => {
  tempDate.value = props.modelValue
})
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>

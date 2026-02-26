import { ref, computed } from 'vue'

export const useTimeValidation = () => {
  const { t, currentLanguage } = useLanguage()

  // Get validation message for time input
  const getTimeValidationMessage = (minTime: string, selectedTime: string): string | null => {
    if (!minTime || !selectedTime) return null

    // Compare times
    if (selectedTime < minTime) {
      const lang = currentLanguage.value

      if (lang === 'es') {
        return `La hora debe ser ${minTime} o posterior`
      } else {
        // Convert 24-hour format to 12-hour format for English
        const [hours, minutes] = minTime.split(':')
        const hour = parseInt(hours, 10)
        const ampm = hour >= 12 ? 'pm' : 'am'
        const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour)
        const displayMinutes = minutes.padStart(2, '0')
        return `value must be ${displayHour}:${displayMinutes} ${ampm} or later`
      }
    }

    return null
  }

  // Format time for display
  const formatTimeForDisplay = (time: string, lang?: string): string => {
    if (!time) return ''

    const language = lang || currentLanguage.value
    const [hours, minutes] = time.split(':')
    const hour = parseInt(hours, 10)

    if (language === 'es') {
      const ampm = hour >= 12 ? 'pm' : 'am'
      const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour)
      return `${displayHour}:${minutes} ${ampm}`
    } else {
      // Keep 24-hour format for English display in validation
      return time
    }
  }

  // Validate time input
  const validateTimeInput = (selectedTime: string, minTime: string): boolean => {
    if (!minTime || !selectedTime) return true
    return selectedTime >= minTime
  }

  // Get translated validation error message
  const getValidationError = (minTime: string, selectedTime: string): string => {
    const lang = currentLanguage.value

    if (lang === 'es') {
      return `La hora debe ser ${minTime} o posterior`
    } else {
      // Format for English with 12-hour format
      const [hours, minutes] = minTime.split(':')
      const hour = parseInt(hours, 10)
      const ampm = hour >= 12 ? 'pm' : 'am'
      const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour)
      const displayMinutes = minutes.padStart(2, '0')
      return `Value must be ${displayHour}:${displayMinutes} ${ampm} or later`
    }
  }

  return {
    getTimeValidationMessage,
    formatTimeForDisplay,
    validateTimeInput,
    getValidationError
  }
}

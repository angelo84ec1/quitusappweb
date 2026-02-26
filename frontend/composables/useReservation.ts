export interface SearchParams {
  pickupLocation: string
  dropoffLocation: string
  pickupDate: string
  pickupTime: string
  dropoffDate: string
  dropoffTime: string
}

export interface Vehicle {
  id: number
  marca: string
  modelo: string
  categoria: string
  transmision: string
  capacidad_pasajeros: number
  maletas: number
  aire_acondicionado: boolean
  caracteristicas?: string
  precio_dia: number
  precio_1_4_dias: number
  precio_5_8_dias: number
  precio_9_14_dias: number
  precio_15_21_dias: number
  precio_22_27_dias: number
  precio_28_mas_dias: number
  imagen?: any
}

export interface SelectedVehicle extends Vehicle {
  dias: number
  precioTotal: number
}

// Removed: Price ranges with multipliers - now using exact prices from Strapi

export const useReservation = () => {
  // Obtener parámetros de búsqueda del sessionStorage
  const getSearchParams = (): SearchParams | null => {
    if (process.client) {
      const stored = sessionStorage.getItem('searchParams')
      return stored ? JSON.parse(stored) : null
    }
    return null
  }

  // Guardar parámetros de búsqueda
  const saveSearchParams = (params: SearchParams) => {
    if (process.client) {
      sessionStorage.setItem('searchParams', JSON.stringify(params))
    }
  }

  // Obtener vehículo seleccionado
  const getSelectedVehicle = (): SelectedVehicle | null => {
    if (process.client) {
      const stored = sessionStorage.getItem('selectedVehicle')
      return stored ? JSON.parse(stored) : null
    }
    return null
  }

  // Guardar vehículo seleccionado
  const saveSelectedVehicle = (vehicle: SelectedVehicle) => {
    if (process.client) {
      sessionStorage.setItem('selectedVehicle', JSON.stringify(vehicle))
    }
  }

  // Calcular días entre dos fechas y horas (usando UTC para evitar problemas de zona horaria)
  const calculateDays = (startDate: string, endDate: string, startTime?: string, endTime?: string): number => {
    // Parse dates from YYYY-MM-DD format (HTML5 date input)
    const [startYear, startMonth, startDay] = startDate.split('-').map(Number)
    const [endYear, endMonth, endDay] = endDate.split('-').map(Number)

    // Parse times if provided, default to 00:00
    let startHour = 0
    let startMinute = 0
    let endHour = 0
    let endMinute = 0

    if (startTime) {
      const [sHour, sMinute] = startTime.split(':').map(Number)
      startHour = sHour
      startMinute = sMinute
    }

    if (endTime) {
      const [eHour, eMinute] = endTime.split(':').map(Number)
      endHour = eHour
      endMinute = eMinute
    }

    // Use UTC to avoid timezone issues in Ecuador (UTC-5)
    const start = new Date(Date.UTC(startYear, startMonth - 1, startDay, startHour, startMinute, 0))
    const end = new Date(Date.UTC(endYear, endMonth - 1, endDay, endHour, endMinute, 0))

    const diffTime = Math.abs(end.getTime() - start.getTime())
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
    const diffHours = Math.floor((diffTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))

    // If there are remaining hours after full days, add 1 day
    const totalDays = diffHours > 0 ? diffDays + 1 : diffDays

    return Math.max(1, totalDays) // Mínimo 1 día
  }

  // Obtener precio por día según rango de días
  const getPriceForDays = (vehicle: Vehicle, days: number): number => {
    let price = 0

    if (days >= 1 && days <= 4) price = vehicle.precio_1_4_dias || vehicle.precio_dia
    else if (days >= 5 && days <= 8) price = vehicle.precio_5_8_dias || vehicle.precio_dia
    else if (days >= 9 && days <= 14) price = vehicle.precio_9_14_dias || vehicle.precio_dia
    else if (days >= 15 && days <= 21) price = vehicle.precio_15_21_dias || vehicle.precio_dia
    else if (days >= 22 && days <= 27) price = vehicle.precio_22_27_dias || vehicle.precio_dia
    else if (days >= 28) price = vehicle.precio_28_mas_dias || vehicle.precio_dia
    else price = vehicle.precio_1_4_dias || vehicle.precio_dia

    // Fallback to precio_dia if all else fails
    return price || vehicle.precio_dia || 0
  }

  // Calcular precio total usando precios exactos de Strapi
  const calculateTotalPrice = (vehicle: Vehicle, days: number): number => {
    const pricePerDay = getPriceForDays(vehicle, days)
    return pricePerDay * days
  }

  // Formatear fecha para mostrar (sin ajustar por zona horaria)
  const formatDate = (dateStr: string): string => {
    if (!dateStr) return ''
    const [year, month, day] = dateStr.split('-').map(Number)

    // Create date at noon UTC to avoid timezone issues
    const date = new Date(Date.UTC(year, month - 1, day, 12, 0, 0))

    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC' // Use UTC to avoid timezone shifts
    })
  }

  // Formatear fecha y hora
  const formatDateTime = (dateStr: string, timeStr?: string): string => {
    const dateFormatted = formatDate(dateStr)
    if (timeStr) {
      return `${dateFormatted} • ${timeStr}`
    }
    return dateFormatted
  }

  // Guardar información del conductor (desde página de reservas)
  const saveDriverInfo = (driverInfo: any) => {
    if (process.client) {
      sessionStorage.setItem('driverInfo', JSON.stringify(driverInfo))
    }
  }

  // Obtener información del conductor
  const getDriverInfo = (): any | null => {
    if (process.client) {
      const stored = sessionStorage.getItem('driverInfo')
      return stored ? JSON.parse(stored) : null
    }
    return null
  }

  // Guardar datos de registro (página 3/4)
  const saveRegistrationData = (userData: any) => {
    if (process.client) {
      sessionStorage.setItem('registrationData', JSON.stringify(userData))
    }
  }

  // Obtener datos de registro
  const getRegistrationData = (): any | null => {
    if (process.client) {
      const stored = sessionStorage.getItem('registrationData')
      return stored ? JSON.parse(stored) : null
    }
    return null
  }

  // Guardar información de pago
  const savePaymentInfo = (paymentInfo: any) => {
    if (process.client) {
      sessionStorage.setItem('paymentInfo', JSON.stringify(paymentInfo))
    }
  }

  // Obtener información de pago
  const getPaymentInfo = (): any | null => {
    if (process.client) {
      const stored = sessionStorage.getItem('paymentInfo')
      return stored ? JSON.parse(stored) : null
    }
    return null
  }

  // Guardar ID de usuario (después del registro)
  const saveUserId = (userId: number) => {
    if (process.client) {
      sessionStorage.setItem('userId', userId.toString())
    }
  }

  // Obtener ID de usuario
  const getUserId = (): number | null => {
    if (process.client) {
      const stored = sessionStorage.getItem('userId')
      return stored ? parseInt(stored, 10) : null
    }
    return null
  }

  // Limpiar todos los datos de la sesión de reserva (después del pago exitoso)
  const clearAllBookingData = () => {
    if (process.client) {
      sessionStorage.removeItem('searchParams')
      sessionStorage.removeItem('selectedVehicle')
      sessionStorage.removeItem('driverInfo')
      sessionStorage.removeItem('registrationData')
      sessionStorage.removeItem('paymentInfo')
      sessionStorage.removeItem('userId')
    }
  }

  // Limpiar datos de sesión (mantener por compatibilidad)
  const clearSessionData = () => {
    clearAllBookingData()
  }

  // Enriquecer vehículo con datos predeterminados faltantes
  const enrichVehicle = (vehicle: any): Vehicle => {
    const luggageDefaults: Record<string, number> = {
      'ECONOMICOS': 2,
      'SEDANES': 3,
      'SUV': 4,
      'PASAJEROS_7': 4,
      'VANS': 6,
      'CAMIONETAS': 2,
      'LUJO': 4
    }

    // Auto-assign category if missing based on model keywords
    let categoria = vehicle.categoria
    if (!categoria) {
      const modelo = (vehicle.modelo || '').toUpperCase()
      const marca = (vehicle.marca || '').toUpperCase()

      if (modelo.includes('SPARK') || modelo.includes('CHEVROLET') || marca.includes('SUZUKI')) {
        categoria = 'ECONOMICOS'
      } else if (modelo.includes('CIVIC') || modelo.includes('COROLLA') || modelo.includes('ELANTRA')) {
        categoria = 'SEDANES'
      } else if (modelo.includes('TRACKER') || modelo.includes('TRACKER') || modelo.includes('4RUNNER')) {
        categoria = 'SUV'
      } else {
        categoria = 'SEDANES' // default
      }
    }

    return {
      ...vehicle,
      categoria,
      maletas: vehicle.maletas || luggageDefaults[categoria] || 2
    }
  }

  return {
    getSearchParams,
    saveSearchParams,
    getSelectedVehicle,
    saveSelectedVehicle,
    calculateDays,
    getPriceForDays,
    calculateTotalPrice,
    formatDate,
    formatDateTime,
    clearSessionData,
    enrichVehicle,
    saveDriverInfo,
    getDriverInfo,
    saveRegistrationData,
    getRegistrationData,
    savePaymentInfo,
    getPaymentInfo,
    saveUserId,
    getUserId,
    clearAllBookingData,
  }
}

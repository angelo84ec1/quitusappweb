export const useApi = () => {
  const config = useRuntimeConfig()
  const apiBase = config.public.apiBase

  const apiCall = async (
    endpoint: string,
    options: {
      method?: string
      body?: any
      headers?: Record<string, string>
    } = {}
  ) => {
    const token = process.client ? localStorage.getItem('auth_token') : null

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers
    }

    try {
      const response = await fetch(`${apiBase}${endpoint}`, {
        method: options.method || 'GET',
        headers,
        body: options.body ? JSON.stringify(options.body) : undefined
      })

      if (!response.ok) {
        let errorDetail = `API Error: ${response.status}`
        try {
          const errorData = await response.json()
          console.error('API Error Response:', errorData)
          errorDetail = errorData.message || errorData.error?.message || errorDetail
        } catch (e) {
          // Response is not JSON
        }
        throw new Error(errorDetail)
      }

      return await response.json()
    } catch (error) {
      console.error('API Call Error:', error)
      throw error
    }
  }

  const getVehiculos = async (params?: Record<string, any>) => {
    const query = new URLSearchParams(params).toString()
    return apiCall(`/api/vehiculos${query ? `?${query}` : ''}`)
  }

  const getVehiculoById = async (id: string) => {
    return apiCall(`/api/vehiculos/${id}`)
  }

  const crearReserva = async (data: any) => {
    console.log('Creating reserva with data:', data)
    return apiCall('/api/reservas', {
      method: 'POST',
      body: data
    })
  }

  const getReservas = async () => {
    return apiCall('/api/reservas')
  }

  const loginUsuario = async (email: string, password: string) => {
    return apiCall('/api/usuarios/login', {
      method: 'POST',
      body: { email, password }
    })
  }

  const registroUsuario = async (data: any) => {
    console.log('Sending registration data to /api/usuario:', data)
    return apiCall('/api/usuario', {
      method: 'POST',
      body: data
    })
  }

  const getOfertas = async () => {
    return apiCall('/api/ofertas')
  }

  const getBlog = async () => {
    return apiCall('/api/blogs')
  }

  const crearContacto = async (data: any) => {
    return apiCall('/api/contactos', {
      method: 'POST',
      body: data
    })
  }

  const getPagos = async () => {
    return apiCall('/api/pagos')
  }

  const crearPago = async (data: any) => {
    console.log('Creating pago with data:', data)
    return apiCall('/api/pagos', {
      method: 'POST',
      body: data
    })
  }

  // ========== ADMIN API FUNCTIONS ==========

  // USUARIOS - Admin
  const getUsuarios = async () => {
    return apiCall('/api/usuarios?populate=reservas')
  }

  const getUsuarioById = async (id: string) => {
    return apiCall(`/api/usuarios/${id}?populate=reservas`)
  }

  const updateUsuario = async (id: string, data: any) => {
    return apiCall(`/api/usuarios/${id}`, {
      method: 'PUT',
      body: data
    })
  }

  const deleteUsuario = async (id: string) => {
    return apiCall(`/api/usuarios/${id}`, {
      method: 'DELETE'
    })
  }

  // RESERVAS - Admin
  const getReservasAdmin = async (populate?: string) => {
    const query = populate ? `?populate=${populate}` : '?populate=usuario&populate=vehiculo&populate=pago'
    return apiCall(`/api/reservas${query}`)
  }

  const getReservaById = async (id: string) => {
    return apiCall(`/api/reservas/${id}?populate=usuario&populate=vehiculo&populate=pago`)
  }

  const updateReserva = async (id: string, data: any) => {
    return apiCall(`/api/reservas/${id}`, {
      method: 'PUT',
      body: data
    })
  }

  const deleteReserva = async (id: string) => {
    return apiCall(`/api/reservas/${id}`, {
      method: 'DELETE'
    })
  }

  // PAGOS - Admin
  const getPagosAdmin = async () => {
    return apiCall('/api/pagos?populate=usuario&populate=reserva')
  }

  const getPagoById = async (id: string) => {
    return apiCall(`/api/pagos/${id}?populate=usuario&populate=reserva`)
  }

  const updatePago = async (id: string, data: any) => {
    return apiCall(`/api/pagos/${id}`, {
      method: 'PUT',
      body: data
    })
  }

  // VEHICULOS - Admin CRUD
  const crearVehiculo = async (data: any) => {
    return apiCall('/api/vehiculos', {
      method: 'POST',
      body: data
    })
  }

  const updateVehiculo = async (id: string, data: any) => {
    return apiCall(`/api/vehiculos/${id}`, {
      method: 'PUT',
      body: data
    })
  }

  const deleteVehiculo = async (id: string) => {
    return apiCall(`/api/vehiculos/${id}`, {
      method: 'DELETE'
    })
  }

  // USUARIOS - Admin creation
  const crearAdminUsuario = async (data: any) => {
    console.log('Creating admin user with data:', data)
    return apiCall('/api/usuario', {
      method: 'POST',
      body: data
    })
  }

  // CONTACTOS - Admin
  const getContactos = async () => {
    return apiCall('/api/contactos')
  }

  const getContactoById = async (id: string) => {
    return apiCall(`/api/contactos/${id}`)
  }

  const updateContacto = async (id: string, data: any) => {
    return apiCall(`/api/contactos/${id}`, {
      method: 'PUT',
      body: data
    })
  }

  const deleteContacto = async (id: string) => {
    return apiCall(`/api/contactos/${id}`, {
      method: 'DELETE'
    })
  }

  return {
    apiCall,
    getVehiculos,
    getVehiculoById,
    crearReserva,
    getReservas,
    loginUsuario,
    registroUsuario,
    getOfertas,
    getBlog,
    crearContacto,
    getPagos,
    crearPago,
    getUsuarios,
    getUsuarioById,
    updateUsuario,
    deleteUsuario,
    getReservasAdmin,
    getReservaById,
    updateReserva,
    deleteReserva,
    getPagosAdmin,
    getPagoById,
    updatePago,
    crearVehiculo,
    updateVehiculo,
    deleteVehiculo,
    crearAdminUsuario,
    getContactos,
    getContactoById,
    updateContacto,
    deleteContacto
  }
}

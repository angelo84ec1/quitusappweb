import { c as useRuntimeConfig } from './server.mjs';

const useApi = () => {
  const config = useRuntimeConfig();
  const apiBase = config.public.apiBase;
  const apiCall = async (endpoint, options = {}) => {
    var _a;
    const token = null;
    const headers = {
      "Content-Type": "application/json",
      ...token,
      ...options.headers
    };
    try {
      const response = await fetch(`${apiBase}${endpoint}`, {
        method: options.method || "GET",
        headers,
        body: options.body ? JSON.stringify(options.body) : void 0
      });
      if (!response.ok) {
        let errorDetail = `API Error: ${response.status}`;
        try {
          const errorData = await response.json();
          console.error("API Error Response:", errorData);
          errorDetail = errorData.message || ((_a = errorData.error) == null ? void 0 : _a.message) || errorDetail;
        } catch (e) {
        }
        throw new Error(errorDetail);
      }
      return await response.json();
    } catch (error) {
      console.error("API Call Error:", error);
      throw error;
    }
  };
  const getVehiculos = async (params) => {
    const query = new URLSearchParams(params).toString();
    return apiCall(`/api/vehiculos${query ? `?${query}` : ""}`);
  };
  const getVehiculoById = async (id) => {
    return apiCall(`/api/vehiculos/${id}`);
  };
  const crearReserva = async (data) => {
    console.log("Creating reserva with data:", data);
    return apiCall("/api/reservas", {
      method: "POST",
      body: data
    });
  };
  const getReservas = async () => {
    return apiCall("/api/reservas");
  };
  const loginUsuario = async (email, password) => {
    return apiCall("/api/usuarios/login", {
      method: "POST",
      body: { email, password }
    });
  };
  const registroUsuario = async (data) => {
    console.log("Sending registration data to /api/usuario:", data);
    return apiCall("/api/usuario", {
      method: "POST",
      body: data
    });
  };
  const getOfertas = async () => {
    return apiCall("/api/ofertas");
  };
  const getBlog = async () => {
    return apiCall("/api/blogs");
  };
  const crearContacto = async (data) => {
    return apiCall("/api/contactos", {
      method: "POST",
      body: data
    });
  };
  const getPagos = async () => {
    return apiCall("/api/pagos");
  };
  const crearPago = async (data) => {
    console.log("Creating pago with data:", data);
    return apiCall("/api/pagos", {
      method: "POST",
      body: data
    });
  };
  const getUsuarios = async () => {
    return apiCall("/api/usuarios?populate=reservas");
  };
  const getUsuarioById = async (id) => {
    return apiCall(`/api/usuarios/${id}?populate=reservas`);
  };
  const updateUsuario = async (id, data) => {
    return apiCall(`/api/usuarios/${id}`, {
      method: "PUT",
      body: data
    });
  };
  const deleteUsuario = async (id) => {
    return apiCall(`/api/usuarios/${id}`, {
      method: "DELETE"
    });
  };
  const getReservasAdmin = async (populate) => {
    const query = populate ? `?populate=${populate}` : "?populate=usuario&populate=vehiculo&populate=pago";
    return apiCall(`/api/reservas${query}`);
  };
  const getReservaById = async (id) => {
    return apiCall(`/api/reservas/${id}?populate=usuario&populate=vehiculo&populate=pago`);
  };
  const updateReserva = async (id, data) => {
    return apiCall(`/api/reservas/${id}`, {
      method: "PUT",
      body: data
    });
  };
  const deleteReserva = async (id) => {
    return apiCall(`/api/reservas/${id}`, {
      method: "DELETE"
    });
  };
  const getPagosAdmin = async () => {
    return apiCall("/api/pagos?populate=usuario&populate=reserva");
  };
  const getPagoById = async (id) => {
    return apiCall(`/api/pagos/${id}?populate=usuario&populate=reserva`);
  };
  const updatePago = async (id, data) => {
    return apiCall(`/api/pagos/${id}`, {
      method: "PUT",
      body: data
    });
  };
  const crearVehiculo = async (data) => {
    return apiCall("/api/vehiculos", {
      method: "POST",
      body: data
    });
  };
  const updateVehiculo = async (id, data) => {
    return apiCall(`/api/vehiculos/${id}`, {
      method: "PUT",
      body: data
    });
  };
  const deleteVehiculo = async (id) => {
    return apiCall(`/api/vehiculos/${id}`, {
      method: "DELETE"
    });
  };
  const crearAdminUsuario = async (data) => {
    console.log("Creating admin user with data:", data);
    return apiCall("/api/usuario", {
      method: "POST",
      body: data
    });
  };
  const getContactos = async () => {
    return apiCall("/api/contactos");
  };
  const getContactoById = async (id) => {
    return apiCall(`/api/contactos/${id}`);
  };
  const updateContacto = async (id, data) => {
    return apiCall(`/api/contactos/${id}`, {
      method: "PUT",
      body: data
    });
  };
  const deleteContacto = async (id) => {
    return apiCall(`/api/contactos/${id}`, {
      method: "DELETE"
    });
  };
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
  };
};

export { useApi as u };
//# sourceMappingURL=useApi-C3_kFRo3.mjs.map

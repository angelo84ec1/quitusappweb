export default {
  routes: [
    {
      method: 'GET',
      path: '/reservas',
      handler: 'reserva.find',
      config: {
        auth: false,
      },
    },
    {
      method: 'GET',
      path: '/reservas/:id',
      handler: 'reserva.findOne',
      config: {
        auth: false,
      },
    },
    {
      method: 'POST',
      path: '/reservas',
      handler: 'reserva.create',
      config: {
        auth: false,
      },
    },
    {
      method: 'PUT',
      path: '/reservas/:id',
      handler: 'reserva.update',
      config: {
        auth: false,
      },
    },
    {
      method: 'DELETE',
      path: '/reservas/:id',
      handler: 'reserva.delete',
      config: {
        auth: false,
      },
    },
  ],
};

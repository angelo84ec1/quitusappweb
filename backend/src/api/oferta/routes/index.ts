export default {
  routes: [
    {
      method: 'GET',
      path: '/oferta',
      handler: 'oferta.find',
    },
    {
      method: 'GET',
      path: '/oferta/:id',
      handler: 'oferta.findOne',
    },
    {
      method: 'POST',
      path: '/oferta',
      handler: 'oferta.create',
    },
    {
      method: 'PUT',
      path: '/oferta/:id',
      handler: 'oferta.update',
    },
    {
      method: 'DELETE',
      path: '/oferta/:id',
      handler: 'oferta.delete',
    },
  ],
};

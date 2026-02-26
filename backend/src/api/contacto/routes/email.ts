/**
 * Email Routes for Contacto API
 */

export default {
  routes: [
    {
      method: 'POST',
      path: '/api/contacto/send-email',
      handler: 'email.sendContactEmail',
      config: {
        auth: false,
        description: 'Send contact form email',
      },
    },
  ],
};

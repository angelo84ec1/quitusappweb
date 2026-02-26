"use strict";
/**
 * Email Routes for Contacto API
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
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

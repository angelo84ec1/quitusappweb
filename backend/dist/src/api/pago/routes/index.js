"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    routes: [
        {
            method: 'GET',
            path: '/pagos',
            handler: 'pago.find',
            config: {
                auth: false,
            },
        },
        {
            method: 'GET',
            path: '/pagos/:id',
            handler: 'pago.findOne',
            config: {
                auth: false,
            },
        },
        {
            method: 'POST',
            path: '/pagos',
            handler: 'pago.create',
            config: {
                auth: false,
            },
        },
        {
            method: 'PUT',
            path: '/pagos/:id',
            handler: 'pago.update',
            config: {
                auth: false,
            },
        },
        {
            method: 'DELETE',
            path: '/pagos/:id',
            handler: 'pago.delete',
            config: {
                auth: false,
            },
        },
    ],
};

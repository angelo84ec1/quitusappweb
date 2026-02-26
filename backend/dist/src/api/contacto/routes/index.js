"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    routes: [
        {
            method: 'GET',
            path: '/contactos',
            handler: 'contacto.find',
            config: {
                auth: false,
                policies: [],
            },
        },
        {
            method: 'GET',
            path: '/contactos/:id',
            handler: 'contacto.findOne',
            config: {
                auth: false,
                policies: [],
            },
        },
        {
            method: 'POST',
            path: '/contactos',
            handler: 'contacto.create',
            config: {
                auth: false,
                policies: [],
            },
        },
        {
            method: 'PUT',
            path: '/contactos/:id',
            handler: 'contacto.update',
            config: {
                auth: false,
                policies: [],
            },
        },
        {
            method: 'DELETE',
            path: '/contactos/:id',
            handler: 'contacto.delete',
            config: {
                auth: false,
                policies: [],
            },
        },
    ],
};

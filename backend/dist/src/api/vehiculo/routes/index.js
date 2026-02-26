"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    routes: [
        {
            method: 'GET',
            path: '/vehiculos',
            handler: 'vehiculo.find',
            config: { auth: false },
        },
        {
            method: 'GET',
            path: '/vehiculos/:id',
            handler: 'vehiculo.findOne',
            config: { auth: false },
        },
        {
            method: 'POST',
            path: '/vehiculos',
            handler: 'vehiculo.create',
            config: { auth: false },
        },
        {
            method: 'PUT',
            path: '/vehiculos/:id',
            handler: 'vehiculo.update',
            config: { auth: false },
        },
        {
            method: 'DELETE',
            path: '/vehiculos/:id',
            handler: 'vehiculo.delete',
            config: { auth: false },
        },
    ],
};

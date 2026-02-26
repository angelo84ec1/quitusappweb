"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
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

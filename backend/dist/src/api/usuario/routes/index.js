"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    routes: [
        {
            method: 'GET',
            path: '/usuarios',
            handler: 'usuario.find',
            config: {
                auth: false,
            },
        },
        {
            method: 'GET',
            path: '/usuarios/:id',
            handler: 'usuario.findOne',
            config: {
                auth: false,
            },
        },
        {
            method: 'POST',
            path: '/usuario',
            handler: 'usuario.create',
            config: {
                auth: false,
            },
        },
        {
            method: 'PUT',
            path: '/usuarios/:id',
            handler: 'usuario.update',
            config: {
                auth: false,
            },
        },
        {
            method: 'DELETE',
            path: '/usuarios/:id',
            handler: 'usuario.delete',
            config: {
                auth: false,
            },
        },
        {
            method: 'POST',
            path: '/usuario/login',
            handler: 'usuario.login',
            config: {
                auth: false,
            },
        },
    ],
};

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    routes: [
        {
            method: 'GET',
            path: '/blog',
            handler: 'blog.find',
        },
        {
            method: 'GET',
            path: '/blog/:id',
            handler: 'blog.findOne',
        },
        {
            method: 'POST',
            path: '/blog',
            handler: 'blog.create',
        },
        {
            method: 'PUT',
            path: '/blog/:id',
            handler: 'blog.update',
        },
        {
            method: 'DELETE',
            path: '/blog/:id',
            handler: 'blog.delete',
        },
    ],
};

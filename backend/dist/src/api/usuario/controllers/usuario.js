"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const controller = {
    async find(ctx) {
        const resource = ctx.state.route.resource || 'api::usuario.usuario';
        ctx.body = await strapi.entityService.findMany(resource, ctx.query);
    },
    async findOne(ctx) {
        const { id } = ctx.params;
        const resource = ctx.state.route.resource || 'api::usuario.usuario';
        ctx.body = await strapi.entityService.findOne(resource, id, ctx.query);
    },
    async create(ctx) {
        const resource = ctx.state.route.resource || 'api::usuario.usuario';
        ctx.body = await strapi.entityService.create(resource, {
            data: ctx.request.body,
        });
    },
    async update(ctx) {
        const { id } = ctx.params;
        const resource = ctx.state.route.resource || 'api::usuario.usuario';
        ctx.body = await strapi.entityService.update(resource, id, {
            data: ctx.request.body,
        });
    },
    async delete(ctx) {
        const { id } = ctx.params;
        const resource = ctx.state.route.resource || 'api::usuario.usuario';
        ctx.body = await strapi.entityService.delete(resource, id);
    },
    async login(ctx) {
        try {
            const { email, password } = ctx.request.body;
            if (!email || !password) {
                ctx.status = 400;
                ctx.body = { error: 'Email y contraseña son requeridos' };
                return;
            }
            // Buscar usuario por email
            const usuarios = await strapi.entityService.findMany('api::usuario.usuario', {
                filters: {
                    email: {
                        $eq: email,
                    },
                },
            });
            if (!usuarios || usuarios.length === 0) {
                ctx.status = 401;
                ctx.body = { error: 'Credenciales inválidas' };
                return;
            }
            const usuario = usuarios[0];
            const attrs = usuario.attributes || usuario;
            // Verificar que es administrador
            if (!attrs.es_administrador) {
                ctx.status = 403;
                ctx.body = { error: 'No tienes permisos de administrador' };
                return;
            }
            // Comparar contraseñas usando bcrypt
            const bcrypt = require('bcryptjs');
            const passwordMatch = await bcrypt.compare(password, attrs.password);
            if (!passwordMatch) {
                ctx.status = 401;
                ctx.body = { error: 'Credenciales inválidas' };
                return;
            }
            // Generar JWT token
            const jwt = require('jsonwebtoken');
            const jwtSecret = process.env.JWT_SECRET || 'quitus-super-secret-key-change-in-production';
            const token = jwt.sign({
                id: usuario.id,
                email: attrs.email,
            }, jwtSecret, {
                expiresIn: '7d',
            });
            // Login exitoso - devolver usuario sin la contraseña y con el token JWT
            const { password: _, ...usuarioSinPassword } = attrs;
            ctx.body = {
                ...usuarioSinPassword,
                jwt: token,
            };
        }
        catch (error) {
            ctx.status = 500;
            ctx.body = { error: 'Error al iniciar sesión' };
            console.error('Login error:', error);
        }
    },
};
exports.default = controller;

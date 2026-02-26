"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const controller = {
    async find(ctx) {
        const uid = 'api::vehiculo.vehiculo';
        ctx.body = await strapi.entityService.findMany(uid, ctx.query);
    },
    async findOne(ctx) {
        const { id } = ctx.params;
        const uid = 'api::vehiculo.vehiculo';
        ctx.body = await strapi.entityService.findOne(uid, id, ctx.query);
    },
    async create(ctx) {
        const payload = ctx.request.body.data || ctx.request.body;
        const uid = 'api::vehiculo.vehiculo';
        ctx.body = await strapi.entityService.create(uid, {
            data: payload,
        });
    },
    async update(ctx) {
        const { id } = ctx.params;
        const payload = ctx.request.body.data || ctx.request.body;
        const uid = 'api::vehiculo.vehiculo';
        ctx.body = await strapi.entityService.update(uid, id, {
            data: payload,
        });
    },
    async delete(ctx) {
        const { id } = ctx.params;
        const uid = 'api::vehiculo.vehiculo';
        ctx.body = await strapi.entityService.delete(uid, id);
    },
};
exports.default = controller;

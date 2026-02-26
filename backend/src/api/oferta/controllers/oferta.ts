import type { Core } from '@strapi/strapi';

const controller: Core.Controller = {
  async find(ctx) {
    const resource = ctx.state.route.resource || 'api::oferta.oferta';
    ctx.body = await strapi.entityService.findMany(resource, ctx.query);
  },

  async findOne(ctx) {
    const { id } = ctx.params;
    const resource = ctx.state.route.resource || 'api::oferta.oferta';
    ctx.body = await strapi.entityService.findOne(resource, id, ctx.query);
  },

  async create(ctx) {
    const resource = ctx.state.route.resource || 'api::oferta.oferta';
    ctx.body = await strapi.entityService.create(resource, {
      data: ctx.request.body,
    });
  },

  async update(ctx) {
    const { id } = ctx.params;
    const resource = ctx.state.route.resource || 'api::oferta.oferta';
    ctx.body = await strapi.entityService.update(resource, id, {
      data: ctx.request.body,
    });
  },

  async delete(ctx) {
    const { id } = ctx.params;
    const resource = ctx.state.route.resource || 'api::oferta.oferta';
    ctx.body = await strapi.entityService.delete(resource, id);
  },
};

export default controller;

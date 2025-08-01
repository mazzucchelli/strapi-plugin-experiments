import type { Core } from '@strapi/strapi';

const controller = ({ strapi }: { strapi: Core.Strapi }) => ({
  index(ctx) {
    ctx.body = strapi
      .plugin('my-first-plugin')
      // the name of the service file & the method.
      .service('service')
      .getWelcomeMessage();
  },
  isEE(ctx) {
    ctx.body = { isEE: strapi.ee };
  },
});

export default controller;

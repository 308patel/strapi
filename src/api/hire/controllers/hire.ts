'use strict';

module.exports = {
  async getAll(ctx: any) {
    const data = await (strapi as any).service('api::hire.hire').getAll();
    return ctx.send({ data });
  },
};

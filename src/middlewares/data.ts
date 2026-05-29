/**
 * `data` middleware
 */

import type { Core } from '@strapi/strapi';

export default (config, { strapi }: { strapi: Core.Strapi }) => {
  // Add your own logic here.
  return async (ctx, next) => {
    strapi.log.info('In data middleware.');
    let d = Array(ctx);

    strapi.log.info(`Reqest url:${d[0].req.url}, Method: ${d[0].req.method} `);
    await next();
  };
};

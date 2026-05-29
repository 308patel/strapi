/**
 * home-page controller
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::home-page.home-page', ({ strapi }) => ({
   async getOne(ctx) {
      const documentId = ctx.params.id;
      const data = await strapi.service('api::home-page.home-page').getOne(documentId);
      return ctx.send({ data });
      // it return data with pagination meta data
      // ctx.params = { id: documentId };
      // const { data, meta } = await super.findOne(ctx);
      // return ctx.send({ data, meta });
   },

   async getAll(ctx){
      const { data, meta } = await super.find(ctx);
      return ctx.send({ data, meta });
   },

   async createData(ctx){
      const {name, description }= ctx.request.body;

      const data = await strapi.documents('api::hire.hire').create({
         data:{
            name,
            description
         },
         // status:'draft'
      });
      console.log("data", data.id);

      // const publishedData = await strapi.documents('api::hire.hire').publish({
      //    documentId: data.documentId,
      // })
      console.log("publishedData", data);


      return ctx.send({data})
   }


}));

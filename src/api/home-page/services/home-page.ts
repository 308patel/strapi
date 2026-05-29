/**
 * home-page service
 */

import { factories } from '@strapi/strapi';
import { id } from 'zod/v4/locales';


export default factories.createCoreService('api::home-page.home-page', ({strapi})=>({
    async getOne(id:string){
        const data = await strapi.documents('api::home-page.home-page').findOne({
            documentId:id
        });
        return data;
    }
}));

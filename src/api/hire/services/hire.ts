'use strict';

module.exports = {
  async getAll() {
    const data = await strapi.documents('api::technology.technology').findMany({
      populate: {
        createdBy: {
          fields: ['id',  'firstname', "lastname", 'username'],
        },
        tech1: { fields: '*' },
        tech2: { fields: '*' },
        // tech3: { fields: '*' },
        tech4: { fields: '*' },
      },
    })
    return data
  },
};

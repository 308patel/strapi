// import type { Core } from '@strapi/strapi';

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) { },

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }) {
    // Check if role already exists
    const existingRole = await strapi
      .db.query('plugin::users-permissions.role')
      .findOne({
        where: { type: 'manager' },
      });

    // Create only if it doesn't exist
    if (!existingRole) {
      await strapi
        .db.query('plugin::users-permissions.role')
        .create({
          data: {
            name: 'Manager',       // Display name
            type: 'manager',       // Unique identifier
            description: 'Manager role with limited access',
          },
        });

      console.log('✅ Manager role created');
    }

  }
}

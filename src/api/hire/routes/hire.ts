export default {
  routes: [
    // {
    //  method: 'GET',
    //  path: '/hire',
    //  handler: 'hire.exampleAction',
    //  config: {
    //    policies: [],
    //    middlewares: [],
    //  },
    // },

    {
      method: 'GET',
      path: '/hire',
      handler: 'hire.getAll',
      config: {
        policies: [],
        middlewares: [],
      }
    }
  ],
};

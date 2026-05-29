export default {
  routes: [
    {
      method: 'GET',
      path: '/home-pages/get-one/:id',
      handler: 'home-page.getOne',
      config: {},
    },
    {
      method: 'GET',
      path: '/home-pages/get-all',
      handler: 'home-page.getAll',
      config: {},
    },
    {
      method: 'POST',
      path: '/home-pages/create-data',
      handler: 'home-page.createData',
      config: {
        policies: [],
        middlewares: [],
      }
    }
  ],
};
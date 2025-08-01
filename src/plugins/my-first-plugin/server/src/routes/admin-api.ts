export default [
  {
    method: 'GET',
    path: '/is-ee',
    handler: 'controller.isEE',
    config: {
      auth: false,
    },
  },
];

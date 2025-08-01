export default [
  {
    method: 'GET',
    path: '/is-ee',
    handler: 'controller.isEE',
    config: {
      policies: ['is-license-owner'],
      //   auth: false,
    },
  },
];

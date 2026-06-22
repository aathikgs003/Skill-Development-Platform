const swaggerConfig = {
  openapi: '3.0.0',
  info: {
    title: 'Skill Development Platform API',
    version: '1.0.0',
    description: 'API documentation for Skill Development & Training Ecosystem Management Platform',
  },
  servers: [
    {
      url: 'http://localhost:5000/api/v1',
      description: 'Local server',
    },
  ],
};

export default swaggerConfig;
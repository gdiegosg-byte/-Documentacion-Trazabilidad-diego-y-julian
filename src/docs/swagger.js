const fs = require('fs');
const path = require('path');
const YAML = require('yaml');
const swaggerUi = require('swagger-ui-express');

const rutaEspecificacion = path.join(__dirname, '..', '..', 'docs', 'openapi.yaml');
const especificacion = YAML.parse(fs.readFileSync(rutaEspecificacion, 'utf8'));

const opciones = {
  customSiteTitle: 'Puesto de Chance API - Documentación',
  swaggerOptions: {
    persistAuthorization: true,
    displayRequestDuration: true,
    docExpansion: 'list',
    filter: true,
  },
};

module.exports = { especificacion, opciones, swaggerUi };

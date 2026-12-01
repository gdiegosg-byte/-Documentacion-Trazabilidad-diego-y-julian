const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const rutas = require('./routes');
const { noEncontrado, manejarErrores } = require('./middlewares/errorHandler');
const { especificacion, opciones, swaggerUi } = require('./docs/swagger');

const app = express();

app.use(cors());
app.use(express.json());
if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));

app.get('/health', (req, res) => res.json({ estado: 'ok', hora: new Date().toISOString() }));
app.use('/api/v1', rutas);

// Documentación interactiva generada desde docs/openapi.yaml (Swagger UI)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(especificacion, opciones));
app.get('/api-docs.json', (req, res) => res.json(especificacion));

app.use(noEncontrado);
app.use(manejarErrores);

module.exports = app;

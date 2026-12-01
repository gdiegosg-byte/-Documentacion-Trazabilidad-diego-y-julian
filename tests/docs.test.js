const { app, request } = require('./helpers');

describe('Documentación de la API', () => {
  test('test_openapi_spec_disponible', async () => {
    const res = await request(app).get('/api-docs.json');
    expect(res.status).toBe(200);
    expect(res.body.openapi).toBe('3.0.3');
    expect(res.body.paths['/api/v1/auth/login']).toBeDefined();
  });

  test('test_swagger_ui_disponible', async () => {
    const res = await request(app).get('/api-docs/');
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toContain('text/html');
    expect(res.text).toContain('Puesto de Chance API - Documentación');
    expect(res.text).toContain('swagger-ui.css');
  });
});

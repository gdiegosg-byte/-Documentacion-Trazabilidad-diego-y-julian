const { app, request, tokenAdmin, tokenVendedor } = require('./helpers');
const store = require('../src/data/store');

let vendedor;
let admin;

beforeEach(async () => {
  store.reset();
  vendedor = await tokenVendedor();
  admin = await tokenAdmin();
});

describe('Sorteos', () => {
  test('test_listar_sorteos', async () => {
    const res = await request(app).get('/api/v1/sorteos').set('Authorization', `Bearer ${vendedor}`);
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(3);
  });

  test('test_filtrar_sorteos_por_tipo', async () => {
    const res = await request(app)
      .get('/api/v1/sorteos?tipo=BALOTO')
      .set('Authorization', `Bearer ${vendedor}`);
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].tipo).toBe('BALOTO');
  });

  test('test_obtener_sorteo', async () => {
    const res = await request(app).get('/api/v1/sorteos/1').set('Authorization', `Bearer ${vendedor}`);
    expect(res.status).toBe(200);
    expect(res.body.nombre).toBe('Lotería de Bogotá');
  });

  test('test_obtener_sorteo_inexistente', async () => {
    const res = await request(app).get('/api/v1/sorteos/999').set('Authorization', `Bearer ${vendedor}`);
    expect(res.status).toBe(404);
  });

  test('test_crear_sorteo_fecha_pasada', async () => {
    const res = await request(app)
      .post('/api/v1/sorteos')
      .set('Authorization', `Bearer ${admin}`)
      .send({ tipo: 'CHANCE', nombre: 'Sorteo inválido', fecha: '2020-01-01T00:00:00.000Z' });
    expect(res.status).toBe(400);
  });

  test('test_vendedor_no_crea_sorteo', async () => {
    const res = await request(app)
      .post('/api/v1/sorteos')
      .set('Authorization', `Bearer ${vendedor}`)
      .send({ tipo: 'CHANCE', nombre: 'No permitido', fecha: new Date(Date.now() + 86400000).toISOString() });
    expect(res.status).toBe(403);
  });
});

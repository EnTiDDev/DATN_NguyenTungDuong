import request from 'supertest';
import { app } from '../app';

describe('Auth API', () => {
  it('health check', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });
});

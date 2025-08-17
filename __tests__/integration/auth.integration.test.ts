import request from 'supertest';
import app from '../app';

describe('Auth Integration Tests', () => {
  test('should register and login a user', async () => {
    const user = { email: 'integration@example.com', password: 'password123', name: 'Integration Test' };
    await request(app).post('/api/register').send(user);
    const loginResponse = await request(app).post('/api/login').send({ email: user.email, password: user.password });
    expect(loginResponse.statusCode).toBe(200);
    expect(loginResponse.body).toHaveProperty('token');
  });
});
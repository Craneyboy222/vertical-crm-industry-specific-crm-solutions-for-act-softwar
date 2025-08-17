import request from 'supertest';
import app from '../app';

describe('User Integration Tests', () => {
  test('should fetch user profile after login', async () => {
    const loginResponse = await request(app).post('/api/login').send({ email: 'test@example.com', password: 'password123' });
    const token = loginResponse.body.token;
    const profileResponse = await request(app).get('/api/users/profile').set('Authorization', `Bearer ${token}`);
    expect(profileResponse.statusCode).toBe(200);
    expect(profileResponse.body).toHaveProperty('email', 'test@example.com');
  });
});
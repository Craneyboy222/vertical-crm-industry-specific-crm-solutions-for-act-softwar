import request from 'supertest';
import app from '../app';

describe('API Endpoints', () => {
  test('GET /api/contacts should return a list of contacts', async () => {
    const response = await request(app).get('/api/contacts');
    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('POST /api/contacts should create a new contact', async () => {
    const newContact = { name: 'John Doe', email: 'john@example.com' };
    const response = await request(app).post('/api/contacts').send(newContact);
    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('id');
  });
});
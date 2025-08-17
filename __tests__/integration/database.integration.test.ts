import request from 'supertest';
import app from '../../src/app';

describe('Contacts API', () => {
  it('should fetch contacts', async () => {
    const response = await request(app).get('/api/contacts');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('should create a new contact', async () => {
    const response = await request(app).post('/api/contacts').send({ user_id: 1, name: 'Alice', phone: '9876543210', email: 'alice@example.com', company: 'Tech Corp' });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });
});

describe('Leads API', () => {
  it('should fetch leads', async () => {
    const response = await request(app).get('/api/leads');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('should create a new lead', async () => {
    const response = await request(app).post('/api/leads').send({ user_id: 1, contact_id: 1, status: 'active', value: 10000 });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });
});
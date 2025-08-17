import { Pool } from 'pg';
import { UserService, ContactService, LeadService } from '../../src/services';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

beforeAll(async () => {
  await pool.connect();
});

afterAll(async () => {
  await pool.end();
});

describe('User Service', () => {
  it('should create a new user', async () => {
    const user = await UserService.createUser({ name: 'John Doe', email: 'john@example.com', role: 'admin' });
    expect(user).toHaveProperty('id');
    expect(user.name).toBe('John Doe');
  });

  it('should retrieve user by ID', async () => {
    const user = await UserService.getUserById(1);
    expect(user).toHaveProperty('id', 1);
  });
});

describe('Contact Service', () => {
  it('should create a new contact', async () => {
    const contact = await ContactService.createContact({ user_id: 1, name: 'Jane Smith', phone: '1234567890', email: 'jane@example.com', company: 'Example Co' });
    expect(contact).toHaveProperty('id');
    expect(contact.name).toBe('Jane Smith');
  });
});

describe('Lead Service', () => {
  it('should create a new lead', async () => {
    const lead = await LeadService.createLead({ user_id: 1, contact_id: 1, status: 'new', value: 5000 });
    expect(lead).toHaveProperty('id');
    expect(lead.status).toBe('new');
  });
});
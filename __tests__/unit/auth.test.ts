import { login, register } from '../services/auth';

describe('Auth Service', () => {
  test('should login a user with valid credentials', async () => {
    const response = await login('test@example.com', 'password123');
    expect(response).toHaveProperty('token');
  });

  test('should not login a user with invalid credentials', async () => {
    await expect(login('test@example.com', 'wrongpassword')).rejects.toThrow('Invalid credentials');
  });

  test('should register a user with valid data', async () => {
    const response = await register('newuser@example.com', 'password123', 'New User');
    expect(response).toHaveProperty('id');
    expect(response).toHaveProperty('email', 'newuser@example.com');
  });
});
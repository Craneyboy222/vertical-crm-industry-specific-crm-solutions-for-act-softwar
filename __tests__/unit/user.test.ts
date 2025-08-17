import { getUser, updateUser } from '../services/user';

describe('User Service', () => {
  test('should retrieve user data by ID', async () => {
    const user = await getUser(1);
    expect(user).toHaveProperty('id', 1);
    expect(user).toHaveProperty('email');
  });

  test('should update user data', async () => {
    const updatedUser = await updateUser(1, { name: 'Updated Name' });
    expect(updatedUser).toHaveProperty('name', 'Updated Name');
  });
});
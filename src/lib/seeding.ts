import { seedData } from '../utils/seeding';

const seedUsers = async () => {
  const users = [
    { name: 'John Doe', email: 'john@example.com', role: 'admin', created_at: new Date() },
    { name: 'Jane Smith', email: 'jane@example.com', role: 'user', created_at: new Date() }
  ];
  await seedData('Users', users);
};

export { seedUsers };
export function generateTestUser() {
  return {
    name: 'Test User',
    email: `testuser${Date.now()}@example.com`,
    role: 'user',
  };
}

export function generateTestContact(user_id: number) {
  return {
    user_id,
    name: 'Test Contact',
    phone: '1234567890',
    email: `testcontact${Date.now()}@example.com`,
    company: 'Test Company',
  };
}
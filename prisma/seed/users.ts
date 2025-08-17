import { PrismaClient } from '@prisma/client';

export default async function seedUsers(prisma: PrismaClient) {
  await prisma.user.createMany({
    data: [
      { name: 'John Doe', email: 'john.doe@example.com', role: 'admin' },
      { name: 'Jane Smith', email: 'jane.smith@example.com', role: 'user' }
    ],
    skipDuplicates: true,
  });
}
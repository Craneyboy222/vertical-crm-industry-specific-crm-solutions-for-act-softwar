import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
(async () => {
  try {
    await prisma.item.create({ data: { title: "Getting started with Vertical CRM | Industry Specific CRM Solutions for Act! Software", description: "Your first record in the system." } });
  } finally {
    await prisma.$disconnect();
  }
})();

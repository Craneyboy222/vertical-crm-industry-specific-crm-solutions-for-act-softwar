/* User model */

import prisma from "../lib/database";

export const getAllUsers = async () => {
  return await prisma.user.findMany();
};

export const getUserById = async (id: number) => {
  return await prisma.user.findUnique({ where: { id } });
};

export const createUser = async (name: string, email: string, role: string) => {
  return await prisma.user.create({
    data: {
      name,
      email,
      role,
    },
  });
};

export const updateUser = async (id: number, data: Partial<{ name: string; email: string; role: string }>) => {
  return await prisma.user.update({
    where: { id },
    data,
  });
};

export const deleteUser = async (id: number) => {
  return await prisma.user.delete({ where: { id } });
};

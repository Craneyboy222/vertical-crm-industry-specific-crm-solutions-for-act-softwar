import { User } from '../types/auth';
import { hashPassword, comparePasswords } from '../utils/encryption';
import { getUserByEmail, saveUser } from '../database/user';

export const registerUser = async (email: string, password: string): Promise<User> => {
  const hashedPassword = await hashPassword(password);
  const user: User = await saveUser({ email, password: hashedPassword });
  return user;
};

export const authenticateUser = async (email: string, password: string): Promise<User | null> => {
  const user = await getUserByEmail(email);
  if (user && await comparePasswords(password, user.password)) {
    return user;
  }
  return null;
};
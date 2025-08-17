export interface UserRepository {
  createUser(user: User): Promise<User>;
  getUserById(id: number): Promise<User | null>;
  updateUser(user: User): Promise<void>;
  deleteUser(id: number): Promise<void>;
}

// Define other repository interfaces similarly
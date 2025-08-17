/* TypeScript types */
export type UserRole = 'admin' | 'manager' | 'user';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  created_at: Date;
}

export interface Contact {
  id: string;
  user_id: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  created_at: Date;
}

// Additional types for Leads, Deals, Tasks, etc., can be added here
export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  created_at: Date;
}

export interface Contact {
  id: number;
  user_id: number;
  name: string;
  phone: string;
  email: string;
  company: string;
  created_at: Date;
}

// Define other model types similarly
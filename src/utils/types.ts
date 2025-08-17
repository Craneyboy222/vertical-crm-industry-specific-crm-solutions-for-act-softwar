export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: Date;
}

export interface Contact {
  id: string;
  userId: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  createdAt: Date;
}
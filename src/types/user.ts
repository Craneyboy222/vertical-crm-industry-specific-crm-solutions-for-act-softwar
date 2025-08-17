/**
 * @file User types and interfaces
 */

/**
 * Enum for user roles
 */
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  MANAGER = 'manager'
}

/**
 * Interface for user object
 */
export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  createdAt: Date;
}

/**
 * Interface for user settings
 */
export interface UserSettings {
  id: number;
  userId: number;
  settingKey: string;
  settingValue: string;
  createdAt: Date;
}
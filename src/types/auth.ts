/**
 * @file Authentication types and interfaces
 */

/**
 * Interface for login request payload
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Interface for login response
 */
export interface LoginResponse {
  token: string;
  user: User;
}

/**
 * Interface for registration request payload
 */
export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

/**
 * Interface for registration response
 */
export interface RegisterResponse {
  user: User;
}
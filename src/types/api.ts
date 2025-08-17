/**
 * @file API types and interfaces
 */

/**
 * Generic API response interface
 */
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

/**
 * Pagination interface for API queries
 */
export interface Pagination {
  page: number;
  limit: number;
  total: number;
}

/**
 * API error response interface
 */
export interface ApiError {
  code: number;
  message: string;
  details?: string;
}
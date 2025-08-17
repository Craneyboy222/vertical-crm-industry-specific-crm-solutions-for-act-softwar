/**
 * @file Error handling types
 */

/**
 * General application error
 */
export class AppError extends Error {
  public readonly code: number;
  public readonly details?: string;

  constructor(message: string, code: number, details?: string) {
    super(message);
    this.code = code;
    this.details = details;
  }
}

/**
 * Specific error for not found scenarios
 */
export class NotFoundError extends AppError {
  constructor(message: string, details?: string) {
    super(message, 404, details);
  }
}

/**
 * Specific error for validation failures
 */
export class ValidationError extends AppError {
  constructor(message: string, details?: string) {
    super(message, 422, details);
  }
}
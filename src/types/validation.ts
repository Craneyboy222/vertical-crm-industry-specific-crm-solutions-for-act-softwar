/**
 * @file Validation types and interfaces
 */

/**
 * Interface for validation error
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Interface for generic validation result
 */
export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}
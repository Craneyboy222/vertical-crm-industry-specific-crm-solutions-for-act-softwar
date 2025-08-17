/**
 * @file Common types and utilities
 */

/**
 * Type for an ID
 */
export type ID = number;

/**
 * Interface for a timestamped entity
 */
export interface TimestampedEntity {
  createdAt: Date;
  updatedAt?: Date;
}

/**
 * Enum for possible entity statuses
 */
export enum EntityStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  DELETED = 'deleted'
}
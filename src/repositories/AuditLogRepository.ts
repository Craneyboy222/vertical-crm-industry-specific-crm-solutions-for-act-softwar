import { Pool } from 'pg';
import { AuditLog } from '../models/AuditLog';
import { BaseRepository } from './BaseRepository';

export class AuditLogRepository extends BaseRepository<AuditLog> {
  constructor(pool: Pool) {
    super(pool, 'audit_logs');
  }

  async findByActionType(actionType: string): Promise<AuditLog[]> {
    try {
      const result = await this.pool.query('SELECT * FROM audit_logs WHERE action_type = $1', [actionType]);
      return result.rows;
    } catch (error) {
      throw new Error(`Error finding audit logs by action type: ${error.message}`);
    }
  }

  // Additional audit log-specific data access methods
}
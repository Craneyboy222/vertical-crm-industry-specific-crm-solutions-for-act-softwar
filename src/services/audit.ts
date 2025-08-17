import { AuditLog } from '../types/security';
import { saveAuditLog } from '../database/audit';

export const logSecurityEvent = (event: AuditLog) => {
  saveAuditLog(event);
};
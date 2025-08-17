import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, user => user.auditLogs)
  user: User;

  @Column('text')
  action: string;

  @Column('jsonb')
  details: any;

  @CreateDateColumn()
  createdAt: Date;
}
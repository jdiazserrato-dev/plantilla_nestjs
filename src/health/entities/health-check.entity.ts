import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('health_checks')
export class HealthCheck {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50 })
  status!: string;

  @Column({ type: 'varchar', length: 100 })
  service!: string;

  /* istanbul ignore next */
  @CreateDateColumn()
  createdAt!: Date;
}

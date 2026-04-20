import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('leads')
export class Lead {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 255 })
  name: string;

  @Column({ unique: true, length: 255 })
  email: string;

  @Column({ length: 50, default: 'NEW' })
  status: string;

  @Column({ name: 'pipeline_stage_id', nullable: true })
  pipelineStageId: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}

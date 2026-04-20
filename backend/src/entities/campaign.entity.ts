import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('campaigns')
export class Campaign {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 255 })
  title: string;

  @Column({ name: 'body_html', type: 'text' })
  bodyHtml: string;

  @Column({ type: 'timestamp', name: 'scheduled_at', nullable: true })
  scheduledAt: Date;

  @Column({ length: 50, default: 'DRAFT' })
  status: string;
}

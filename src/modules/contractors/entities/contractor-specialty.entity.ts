import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';

@Entity('mkf_contractor_specialty')
export class ContractorSpecialty extends BaseEntity {
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'contractor_user_id' })
  contractor: User;

  @Column()
  title: string;

  @Column()
  level: string;

  @Column({ name: 'years_experience', default: 0 })
  yearsExperience: number;

  @Column({ name: 'skills_json', type: 'json', nullable: true })
  skillsJson: string[];

  @Column({ name: 'certifications_json', type: 'json', nullable: true })
  certificationsJson: Array<{ title: string; expiry?: string }>;

  @Column({ name: 'documents_json', type: 'json', nullable: true })
  documentsJson: Array<{ title: string }>;
}

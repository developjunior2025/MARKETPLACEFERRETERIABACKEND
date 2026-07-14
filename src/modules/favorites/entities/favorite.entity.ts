import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';

export enum FavoriteTargetType {
  PRODUCT = 'product',
  COMPANY = 'company',
  BRAND = 'brand',
  CONTRACTOR = 'contractor',
}

@Entity('mkf_favorite')
export class Favorite extends BaseEntity {
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'target_type', type: 'enum', enum: FavoriteTargetType })
  targetType: FavoriteTargetType;

  @Column({ name: 'target_id' })
  targetId: number;
}

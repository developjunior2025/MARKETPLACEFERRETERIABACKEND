import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Company } from '../../companies/entities/company.entity';

export enum WarehouseStatus {
  OPERATIVO = 'operativo',
  MANTENIMIENTO = 'mantenimiento',
  EN_RUTA = 'en_ruta',
}

@Entity('mkf_warehouse')
export class Warehouse extends BaseEntity {
  @ManyToOne(() => Company, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column()
  name: string;

  @Column({ nullable: true })
  city: string;

  @Column({
    type: 'enum',
    enum: WarehouseStatus,
    default: WarehouseStatus.OPERATIVO,
  })
  status: WarehouseStatus;

  @Column({ name: 'capacity_percent', type: 'int', default: 0 })
  capacityPercent: number;
}

import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { QuoteRequest } from './quote-request.entity';
import { ProductMaster } from '../../products/entities/product-master.entity';

@Entity('mkf_quote_request_line')
export class QuoteRequestLine extends BaseEntity {
  @ManyToOne(() => QuoteRequest, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'quote_request_id' })
  quoteRequest: QuoteRequest;

  @ManyToOne(() => ProductMaster, { nullable: true })
  @JoinColumn({ name: 'product_id' })
  product: ProductMaster;

  @Column({ name: 'product_name_free_text', nullable: true })
  productNameFreeText: string;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  quantity: string;

  @Column({ name: 'unit_of_measure', default: 'unidad' })
  unitOfMeasure: string;

  @Column({ type: 'text', nullable: true })
  notes: string;
}

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { ProductCategory } from './entities/product-category.entity';
import { ProductSubcategory } from './entities/product-subcategory.entity';
import { ProductMaster } from './entities/product-master.entity';
import { FurProduct } from './entities/fur-product.entity';
import { CompanyProduct } from './entities/company-product.entity';
import { CompanyProductPrice } from './entities/company-product-price.entity';
import { CompanyProductAvailability } from './entities/company-product-availability.entity';
import { CompanyProductView } from './entities/company-product-view.entity';
import { CompanyProductClick } from './entities/company-product-click.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProductCategory,
      ProductSubcategory,
      ProductMaster,
      FurProduct,
      CompanyProduct,
      CompanyProductPrice,
      CompanyProductAvailability,
      CompanyProductView,
      CompanyProductClick,
    ]),
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
  exports: [TypeOrmModule, ProductsService],
})
export class ProductsModule {}

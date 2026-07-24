import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Warehouse } from './entities/warehouse.entity';
import { StockLevel } from './entities/stock-level.entity';
import { CompanyProductPrice } from '../products/entities/company-product-price.entity';
import { CreateWarehouseDto } from './dto/create-warehouse.dto';
import { UpdateWarehouseDto } from './dto/update-warehouse.dto';
import { UpsertStockLevelDto } from './dto/upsert-stock-level.dto';

@Injectable()
export class InventoryService {
  constructor(
    @InjectRepository(Warehouse)
    private readonly warehouseRepository: Repository<Warehouse>,
    @InjectRepository(StockLevel)
    private readonly stockLevelRepository: Repository<StockLevel>,
    @InjectRepository(CompanyProductPrice)
    private readonly priceRepository: Repository<CompanyProductPrice>,
  ) {}

  async createWarehouse(
    companyId: number,
    dto: CreateWarehouseDto,
  ): Promise<Warehouse> {
    const warehouse = this.warehouseRepository.create({
      ...dto,
      company: { id: companyId },
    });
    return this.warehouseRepository.save(warehouse);
  }

  listWarehouses(companyId: number): Promise<Warehouse[]> {
    return this.warehouseRepository.find({
      where: { company: { id: companyId } },
      order: { name: 'ASC' },
    });
  }

  async findWarehouse(id: number): Promise<Warehouse> {
    const warehouse = await this.warehouseRepository.findOne({ where: { id } });
    if (!warehouse) {
      throw new NotFoundException(`Almacén ${id} no encontrado`);
    }
    return warehouse;
  }

  async updateWarehouse(
    id: number,
    dto: UpdateWarehouseDto,
  ): Promise<Warehouse> {
    const warehouse = await this.findWarehouse(id);
    Object.assign(warehouse, dto);
    return this.warehouseRepository.save(warehouse);
  }

  async upsertStockLevel(dto: UpsertStockLevelDto): Promise<StockLevel> {
    let stockLevel = await this.stockLevelRepository.findOne({
      where: {
        warehouse: { id: dto.warehouseId },
        companyProduct: { id: dto.companyProductId },
      },
    });

    if (!stockLevel) {
      stockLevel = this.stockLevelRepository.create({
        warehouse: { id: dto.warehouseId },
        companyProduct: { id: dto.companyProductId },
      });
    }

    stockLevel.quantity = dto.quantity;
    stockLevel.minThreshold = dto.minThreshold;
    return this.stockLevelRepository.save(stockLevel);
  }

  listStockLevels(filters: {
    companyId: number;
    warehouseId?: number;
    search?: string;
  }): Promise<StockLevel[]> {
    const query = this.stockLevelRepository
      .createQueryBuilder('stock')
      .innerJoinAndSelect('stock.warehouse', 'warehouse')
      .innerJoinAndSelect('stock.companyProduct', 'companyProduct')
      .innerJoinAndSelect('companyProduct.product', 'product')
      .leftJoinAndSelect('product.category', 'category')
      .where('warehouse.company_id = :companyId', { companyId: filters.companyId });

    if (filters.warehouseId) {
      query.andWhere('warehouse.id = :warehouseId', {
        warehouseId: filters.warehouseId,
      });
    }

    if (filters.search) {
      query.andWhere('(product.name LIKE :search OR product.sku LIKE :search)', {
        search: `%${filters.search}%`,
      });
    }

    return query.orderBy('product.name', 'ASC').getMany();
  }

  async getAggregatedStock(companyProductId: number): Promise<number> {
    const result = await this.stockLevelRepository
      .createQueryBuilder('stock')
      .select('COALESCE(SUM(stock.quantity), 0)', 'sum')
      .where('stock.company_product_id = :companyProductId', { companyProductId })
      .getRawOne<{ sum: string }>();
    return Number(result?.sum ?? 0);
  }

  async getInventorySummary(companyId: number) {
    const stockLevels = await this.listStockLevels({ companyId });

    const totalUnits = stockLevels.reduce((sum, level) => sum + level.quantity, 0);
    const lowStock = stockLevels.filter(
      (level) => level.quantity > 0 && level.quantity <= level.minThreshold,
    ).length;
    const outOfStock = stockLevels.filter((level) => level.quantity === 0).length;

    let valuation = 0;
    for (const level of stockLevels) {
      const latestPrice = await this.priceRepository.findOne({
        where: { companyProduct: { id: level.companyProduct.id } },
        order: { createdAt: 'DESC' },
      });
      if (latestPrice) {
        valuation += Number(latestPrice.price) * level.quantity;
      }
    }

    return {
      totalUnits,
      lowStock,
      outOfStock,
      valuation: valuation.toFixed(2),
    };
  }
}

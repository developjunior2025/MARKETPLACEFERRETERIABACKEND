import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { CreateWarehouseDto } from './dto/create-warehouse.dto';
import { UpdateWarehouseDto } from './dto/update-warehouse.dto';
import { UpsertStockLevelDto } from './dto/upsert-stock-level.dto';

@Controller()
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Post('companies/:companyId/warehouses')
  createWarehouse(
    @Param('companyId', ParseIntPipe) companyId: number,
    @Body() dto: CreateWarehouseDto,
  ) {
    return this.inventoryService.createWarehouse(companyId, dto);
  }

  @Get('companies/:companyId/warehouses')
  listWarehouses(@Param('companyId', ParseIntPipe) companyId: number) {
    return this.inventoryService.listWarehouses(companyId);
  }

  @Patch('warehouses/:id')
  updateWarehouse(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateWarehouseDto,
  ) {
    return this.inventoryService.updateWarehouse(id, dto);
  }

  @Post('stock-levels')
  upsertStockLevel(@Body() dto: UpsertStockLevelDto) {
    return this.inventoryService.upsertStockLevel(dto);
  }

  @Get('companies/:companyId/stock-levels')
  listStockLevels(
    @Param('companyId', ParseIntPipe) companyId: number,
    @Query('warehouseId') warehouseId?: string,
    @Query('search') search?: string,
  ) {
    return this.inventoryService.listStockLevels({
      companyId,
      warehouseId: warehouseId ? Number(warehouseId) : undefined,
      search,
    });
  }

  @Get('companies/:companyId/inventory-summary')
  getInventorySummary(@Param('companyId', ParseIntPipe) companyId: number) {
    return this.inventoryService.getInventorySummary(companyId);
  }
}

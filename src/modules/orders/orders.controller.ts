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
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(@Body() dto: CreateOrderDto) {
    return this.ordersService.create(dto);
  }

  @Get()
  findAll(
    @Query('companyId') companyId?: string,
    @Query('buyerUserId') buyerUserId?: string,
  ) {
    return this.ordersService.findAll({
      companyId: companyId ? Number(companyId) : undefined,
      buyerUserId: buyerUserId ? Number(buyerUserId) : undefined,
    });
  }

  @Get('stats')
  getCompanyStats(@Query('companyId', ParseIntPipe) companyId: number) {
    return this.ordersService.getCompanyStats(companyId);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.findOne(id);
  }

  @Get(':id/items')
  listItems(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.listItems(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateOrderDto) {
    return this.ordersService.update(id, dto);
  }
}

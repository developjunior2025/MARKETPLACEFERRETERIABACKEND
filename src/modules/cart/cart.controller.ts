import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { CartService } from './cart.service';
import { SyncCartDto } from './dto/sync-cart.dto';

@Controller('carts')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  getByUser(@Query('userId') userId: string) {
    return this.cartService.getByUser(Number(userId));
  }

  @Post('sync')
  sync(@Body() dto: SyncCartDto) {
    return this.cartService.syncCart(dto);
  }
}

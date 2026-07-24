import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AdminGuard } from '../../common/guards/admin.guard';
import { ProductsService } from './products.service';
import { CreateProductCategoryDto } from './dto/create-product-category.dto';
import { UpdateProductCategoryDto } from './dto/update-product-category.dto';
import { CreateProductSubcategoryDto } from './dto/create-product-subcategory.dto';
import { UpdateProductSubcategoryDto } from './dto/update-product-subcategory.dto';
import { CreateProductMasterDto } from './dto/create-product-master.dto';
import { UpdateProductMasterDto } from './dto/update-product-master.dto';
import { UpdateFurProductDto } from './dto/update-fur-product.dto';
import { CreateCompanyProductDto } from './dto/create-company-product.dto';
import { UpdateCompanyProductDto } from './dto/update-company-product.dto';
import { CreateCompanyProductPriceDto } from './dto/create-company-product-price.dto';
import { CreateCompanyProductAvailabilityDto } from './dto/create-company-product-availability.dto';
import { CreateCompanyProductViewDto } from './dto/create-company-product-view.dto';
import { CreateCompanyProductClickDto } from './dto/create-company-product-click.dto';

@Controller()
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post('product-categories')
  createCategory(@Body() dto: CreateProductCategoryDto) {
    return this.productsService.createCategory(dto);
  }

  @Get('product-categories')
  findAllCategories() {
    return this.productsService.findAllCategories();
  }

  @Get('product-categories/:id')
  findCategory(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findCategory(id);
  }

  @Patch('product-categories/:id')
  @UseGuards(AdminGuard)
  updateCategory(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProductCategoryDto,
  ) {
    return this.productsService.updateCategory(id, dto);
  }

  @Delete('product-categories/:id')
  @UseGuards(AdminGuard)
  removeCategory(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.removeCategory(id);
  }

  @Get('admin/product-categories')
  @UseGuards(AdminGuard)
  findCategoriesWithCounts() {
    return this.productsService.findCategoriesWithCounts();
  }

  @Post('product-subcategories')
  createSubcategory(@Body() dto: CreateProductSubcategoryDto) {
    return this.productsService.createSubcategory(dto);
  }

  @Get('product-categories/:id/subcategories')
  findSubcategories(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findSubcategoriesByCategory(id);
  }

  @Patch('product-subcategories/:id')
  @UseGuards(AdminGuard)
  updateSubcategory(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProductSubcategoryDto,
  ) {
    return this.productsService.updateSubcategory(id, dto);
  }

  @Delete('product-subcategories/:id')
  @UseGuards(AdminGuard)
  removeSubcategory(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.removeSubcategory(id);
  }

  @Post('products')
  createProduct(@Body() dto: CreateProductMasterDto) {
    return this.productsService.createProduct(dto);
  }

  @Get('products')
  findAllProducts() {
    return this.productsService.findAllProducts();
  }

  @Get('products/:id')
  findProduct(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findProduct(id);
  }

  @Patch('products/:id')
  updateProduct(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProductMasterDto,
  ) {
    return this.productsService.updateProduct(id, dto);
  }

  @Delete('products/:id')
  removeProduct(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.removeProduct(id);
  }

  @Get('products/:id/fur')
  getFurProduct(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.getOrCreateFurProduct(id);
  }

  @Patch('products/:id/fur')
  updateFurProduct(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateFurProductDto,
  ) {
    return this.productsService.updateFurProduct(id, dto);
  }

  @Get('products/:id/listings')
  findListingsForProduct(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findCompanyProductsByProduct(id);
  }

  @Post('company-products')
  createCompanyProduct(@Body() dto: CreateCompanyProductDto) {
    return this.productsService.createCompanyProduct(dto);
  }

  @Get('companies/:companyId/products')
  findCompanyProducts(
    @Param('companyId', ParseIntPipe) companyId: number,
    @Query('search') search?: string,
    @Query('categoryId') categoryId?: string,
    @Query('brandId') brandId?: string,
    @Query('status') status?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.productsService.findCompanyProductsByCompany(companyId, {
      search,
      categoryId: categoryId ? Number(categoryId) : undefined,
      brandId: brandId ? Number(brandId) : undefined,
      status,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });
  }

  @Get('companies/:companyId/products/count')
  countCompanyProducts(@Param('companyId', ParseIntPipe) companyId: number) {
    return this.productsService.countCompanyProducts(companyId);
  }

  @Get('companies/:companyId/engagement-stats')
  getCompanyEngagementStats(@Param('companyId', ParseIntPipe) companyId: number) {
    return this.productsService.getCompanyEngagementStats(companyId);
  }

  @Get('company-products/:id')
  findCompanyProduct(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findCompanyProduct(id);
  }

  @Patch('company-products/:id')
  updateCompanyProduct(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCompanyProductDto,
  ) {
    return this.productsService.updateCompanyProduct(id, dto);
  }

  @Delete('company-products/:id')
  removeCompanyProduct(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.removeCompanyProduct(id);
  }

  @Post('company-products/:id/prices')
  addPrice(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateCompanyProductPriceDto,
  ) {
    return this.productsService.addPrice(id, dto);
  }

  @Get('company-products/:id/prices')
  listPrices(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.listPrices(id);
  }

  @Post('company-products/:id/availability')
  setAvailability(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateCompanyProductAvailabilityDto,
  ) {
    return this.productsService.setAvailability(id, dto);
  }

  @Get('company-products/:id/availability')
  getLatestAvailability(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.getLatestAvailability(id);
  }

  @Post('company-products/:id/views')
  registerView(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateCompanyProductViewDto,
  ) {
    return this.productsService.registerView(id, dto);
  }

  @Post('company-products/:id/clicks')
  registerClick(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateCompanyProductClickDto,
  ) {
    return this.productsService.registerClick(id, dto);
  }
}

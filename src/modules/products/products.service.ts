import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductCategory } from './entities/product-category.entity';
import { ProductSubcategory } from './entities/product-subcategory.entity';
import { ProductMaster } from './entities/product-master.entity';
import { FurProduct } from './entities/fur-product.entity';
import { CompanyProduct } from './entities/company-product.entity';
import { CompanyProductPrice } from './entities/company-product-price.entity';
import { CompanyProductAvailability } from './entities/company-product-availability.entity';
import { CompanyProductView } from './entities/company-product-view.entity';
import { CompanyProductClick } from './entities/company-product-click.entity';
import { CreateProductCategoryDto } from './dto/create-product-category.dto';
import { CreateProductSubcategoryDto } from './dto/create-product-subcategory.dto';
import { CreateProductMasterDto } from './dto/create-product-master.dto';
import { UpdateProductMasterDto } from './dto/update-product-master.dto';
import { UpdateFurProductDto } from './dto/update-fur-product.dto';
import { CreateCompanyProductDto } from './dto/create-company-product.dto';
import { UpdateCompanyProductDto } from './dto/update-company-product.dto';
import { CreateCompanyProductPriceDto } from './dto/create-company-product-price.dto';
import { CreateCompanyProductAvailabilityDto } from './dto/create-company-product-availability.dto';
import { CreateCompanyProductViewDto } from './dto/create-company-product-view.dto';
import { CreateCompanyProductClickDto } from './dto/create-company-product-click.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(ProductCategory)
    private readonly categoryRepository: Repository<ProductCategory>,
    @InjectRepository(ProductSubcategory)
    private readonly subcategoryRepository: Repository<ProductSubcategory>,
    @InjectRepository(ProductMaster)
    private readonly productRepository: Repository<ProductMaster>,
    @InjectRepository(FurProduct)
    private readonly furProductRepository: Repository<FurProduct>,
    @InjectRepository(CompanyProduct)
    private readonly companyProductRepository: Repository<CompanyProduct>,
    @InjectRepository(CompanyProductPrice)
    private readonly priceRepository: Repository<CompanyProductPrice>,
    @InjectRepository(CompanyProductAvailability)
    private readonly availabilityRepository: Repository<CompanyProductAvailability>,
    @InjectRepository(CompanyProductView)
    private readonly viewRepository: Repository<CompanyProductView>,
    @InjectRepository(CompanyProductClick)
    private readonly clickRepository: Repository<CompanyProductClick>,
  ) {}

  // Categories
  createCategory(dto: CreateProductCategoryDto): Promise<ProductCategory> {
    return this.categoryRepository.save(this.categoryRepository.create(dto));
  }

  findAllCategories(): Promise<ProductCategory[]> {
    return this.categoryRepository.find();
  }

  async findCategory(id: number): Promise<ProductCategory> {
    const category = await this.categoryRepository.findOne({ where: { id } });
    if (!category) {
      throw new NotFoundException(`Categoría ${id} no encontrada`);
    }
    return category;
  }

  async updateCategory(id: number, dto: Partial<ProductCategory>): Promise<ProductCategory> {
    const category = await this.findCategory(id);
    Object.assign(category, dto);
    return this.categoryRepository.save(category);
  }

  async removeCategory(id: number): Promise<void> {
    const category = await this.findCategory(id);
    await this.categoryRepository.remove(category);
  }

  async findCategoriesWithCounts() {
    const categories = await this.categoryRepository.find();
    return Promise.all(
      categories.map(async (category) => ({
        ...category,
        productCount: await this.productRepository.count({
          where: { category: { id: category.id } },
        }),
      })),
    );
  }

  // Subcategories
  async createSubcategory(
    dto: CreateProductSubcategoryDto,
  ): Promise<ProductSubcategory> {
    await this.findCategory(dto.categoryId);
    const subcategory = this.subcategoryRepository.create({
      name: dto.name,
      slug: dto.slug,
      description: dto.description,
      category: { id: dto.categoryId },
    });
    return this.subcategoryRepository.save(subcategory);
  }

  findSubcategoriesByCategory(
    categoryId: number,
  ): Promise<ProductSubcategory[]> {
    return this.subcategoryRepository.find({
      where: { category: { id: categoryId } },
    });
  }

  async findSubcategory(id: number): Promise<ProductSubcategory> {
    const subcategory = await this.subcategoryRepository.findOne({ where: { id } });
    if (!subcategory) {
      throw new NotFoundException(`Subcategoría ${id} no encontrada`);
    }
    return subcategory;
  }

  async updateSubcategory(
    id: number,
    dto: Partial<ProductSubcategory>,
  ): Promise<ProductSubcategory> {
    const subcategory = await this.findSubcategory(id);
    Object.assign(subcategory, dto);
    return this.subcategoryRepository.save(subcategory);
  }

  async removeSubcategory(id: number): Promise<void> {
    const subcategory = await this.findSubcategory(id);
    await this.subcategoryRepository.remove(subcategory);
  }

  // Product master
  async createProduct(dto: CreateProductMasterDto): Promise<ProductMaster> {
    await this.findCategory(dto.categoryId);
    const product = this.productRepository.create({
      sku: dto.sku,
      name: dto.name,
      slug: dto.slug,
      description: dto.description,
      unitOfMeasure: dto.unitOfMeasure,
      mainImageUrl: dto.mainImageUrl,
      galleryJson: dto.galleryJson,
      specsJson: dto.specsJson,
      category: { id: dto.categoryId },
      subcategory: dto.subcategoryId ? { id: dto.subcategoryId } : undefined,
      brand: dto.brandId ? { id: dto.brandId } : undefined,
    });
    return this.productRepository.save(product);
  }

  findAllProducts(): Promise<ProductMaster[]> {
    return this.productRepository.find({
      relations: { category: true, subcategory: true, brand: true },
    });
  }

  async findProduct(id: number): Promise<ProductMaster> {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: { category: true, subcategory: true, brand: true },
    });
    if (!product) {
      throw new NotFoundException(`Producto ${id} no encontrado`);
    }
    return product;
  }

  async updateProduct(
    id: number,
    dto: UpdateProductMasterDto,
  ): Promise<ProductMaster> {
    const product = await this.findProduct(id);
    Object.assign(product, {
      ...dto,
      category: dto.categoryId ? { id: dto.categoryId } : product.category,
      subcategory: dto.subcategoryId
        ? { id: dto.subcategoryId }
        : product.subcategory,
      brand: dto.brandId ? { id: dto.brandId } : product.brand,
    });
    return this.productRepository.save(product);
  }

  async removeProduct(id: number): Promise<void> {
    const product = await this.findProduct(id);
    await this.productRepository.remove(product);
  }

  // FUR product (ficha única de registro)
  async getOrCreateFurProduct(productId: number): Promise<FurProduct> {
    await this.findProduct(productId);
    let fur = await this.furProductRepository.findOne({
      where: { product: { id: productId } },
    });
    if (!fur) {
      fur = this.furProductRepository.create({
        product: { id: productId },
        furCode: `FUR-${productId}-${Date.now()}`,
      });
      fur = await this.furProductRepository.save(fur);
    }
    return fur;
  }

  async updateFurProduct(
    productId: number,
    dto: UpdateFurProductDto,
  ): Promise<FurProduct> {
    const fur = await this.getOrCreateFurProduct(productId);
    Object.assign(fur, dto);
    return this.furProductRepository.save(fur);
  }

  // Company product (catálogo publicado por empresa)
  async createCompanyProduct(
    dto: CreateCompanyProductDto,
  ): Promise<CompanyProduct> {
    await this.findProduct(dto.productId);
    const companyProduct = this.companyProductRepository.create({
      externalUrl: dto.externalUrl,
      notes: dto.notes,
      company: { id: dto.companyId },
      product: { id: dto.productId },
    });
    return this.companyProductRepository.save(companyProduct);
  }

  findCompanyProductsByCompany(
    companyId: number,
    filters: {
      search?: string;
      categoryId?: number;
      brandId?: number;
      status?: string;
      page?: number;
      limit?: number;
    } = {},
  ): Promise<CompanyProduct[]> {
    const query = this.companyProductRepository
      .createQueryBuilder('companyProduct')
      .innerJoinAndSelect('companyProduct.product', 'product')
      .leftJoinAndSelect('product.category', 'category')
      .leftJoinAndSelect('product.brand', 'brand')
      .where('companyProduct.company_id = :companyId', { companyId });

    if (filters.search) {
      query.andWhere('(product.name LIKE :search OR product.sku LIKE :search)', {
        search: `%${filters.search}%`,
      });
    }

    if (filters.categoryId) {
      query.andWhere('category.id = :categoryId', { categoryId: filters.categoryId });
    }

    if (filters.brandId) {
      query.andWhere('brand.id = :brandId', { brandId: filters.brandId });
    }

    if (filters.status) {
      query.andWhere('companyProduct.status = :status', { status: filters.status });
    }

    if (filters.page && filters.limit) {
      query.skip((filters.page - 1) * filters.limit).take(filters.limit);
    }

    return query.orderBy('product.name', 'ASC').getMany();
  }

  countCompanyProducts(companyId: number): Promise<number> {
    return this.companyProductRepository.count({
      where: { company: { id: companyId } },
    });
  }

  async getCompanyEngagementStats(companyId: number) {
    const [views, clicks] = await Promise.all([
      this.viewRepository
        .createQueryBuilder('view')
        .innerJoin('view.companyProduct', 'companyProduct')
        .where('companyProduct.company_id = :companyId', { companyId })
        .getCount(),
      this.clickRepository
        .createQueryBuilder('click')
        .innerJoin('click.companyProduct', 'companyProduct')
        .where('companyProduct.company_id = :companyId', { companyId })
        .getCount(),
    ]);

    const conversionRate = views > 0 ? Number(((clicks / views) * 100).toFixed(1)) : 0;

    return { profileViews: views, clicks, conversionRate };
  }

  findCompanyProductsByProduct(productId: number): Promise<CompanyProduct[]> {
    return this.companyProductRepository.find({
      where: { product: { id: productId } },
      relations: { company: true },
    });
  }

  async findCompanyProduct(id: number): Promise<CompanyProduct> {
    const companyProduct = await this.companyProductRepository.findOne({
      where: { id },
      relations: { company: true, product: true },
    });
    if (!companyProduct) {
      throw new NotFoundException(`Catálogo de producto ${id} no encontrado`);
    }
    return companyProduct;
  }

  async updateCompanyProduct(
    id: number,
    dto: UpdateCompanyProductDto,
  ): Promise<CompanyProduct> {
    const companyProduct = await this.findCompanyProduct(id);
    Object.assign(companyProduct, dto);
    return this.companyProductRepository.save(companyProduct);
  }

  async removeCompanyProduct(id: number): Promise<void> {
    const companyProduct = await this.findCompanyProduct(id);
    await this.companyProductRepository.remove(companyProduct);
  }

  // Price history
  async addPrice(
    companyProductId: number,
    dto: CreateCompanyProductPriceDto,
  ): Promise<CompanyProductPrice> {
    await this.findCompanyProduct(companyProductId);
    const price = this.priceRepository.create({
      price: dto.price,
      currency: dto.currency,
      validFrom: dto.validFrom ? new Date(dto.validFrom) : undefined,
      validTo: dto.validTo ? new Date(dto.validTo) : undefined,
      companyProduct: { id: companyProductId },
    });
    return this.priceRepository.save(price);
  }

  listPrices(companyProductId: number): Promise<CompanyProductPrice[]> {
    return this.priceRepository.find({
      where: { companyProduct: { id: companyProductId } },
      order: { createdAt: 'DESC' },
    });
  }

  // Availability
  async setAvailability(
    companyProductId: number,
    dto: CreateCompanyProductAvailabilityDto,
  ): Promise<CompanyProductAvailability> {
    await this.findCompanyProduct(companyProductId);
    const availability = this.availabilityRepository.create({
      availabilityStatus: dto.availabilityStatus,
      note: dto.note,
      companyProduct: { id: companyProductId },
      updatedBy: dto.updatedByUserId ? { id: dto.updatedByUserId } : undefined,
    });
    return this.availabilityRepository.save(availability);
  }

  async getLatestAvailability(
    companyProductId: number,
  ): Promise<CompanyProductAvailability | null> {
    return this.availabilityRepository.findOne({
      where: { companyProduct: { id: companyProductId } },
      order: { createdAt: 'DESC' },
    });
  }

  // Views & clicks (analítica ligera)
  async registerView(
    companyProductId: number,
    dto: CreateCompanyProductViewDto,
  ): Promise<CompanyProductView> {
    await this.findCompanyProduct(companyProductId);
    const view = this.viewRepository.create({
      userAgent: dto.userAgent,
      ipHash: dto.ipHash,
      viewedAt: new Date(),
      companyProduct: { id: companyProductId },
      user: dto.userId ? { id: dto.userId } : undefined,
    });
    return this.viewRepository.save(view);
  }

  async registerClick(
    companyProductId: number,
    dto: CreateCompanyProductClickDto,
  ): Promise<CompanyProductClick> {
    await this.findCompanyProduct(companyProductId);
    const click = this.clickRepository.create({
      clickType: dto.clickType,
      clickedAt: new Date(),
      companyProduct: { id: companyProductId },
      user: dto.userId ? { id: dto.userId } : undefined,
    });
    return this.clickRepository.save(click);
  }
}

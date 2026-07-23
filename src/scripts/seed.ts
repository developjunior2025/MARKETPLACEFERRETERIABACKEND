import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AppModule } from '../app.module';
import { CartItem } from '../modules/cart/entities/cart-item.entity';
import { Cart } from '../modules/cart/entities/cart.entity';
import { CompanyBadge } from '../modules/companies/entities/company-badge.entity';
import { CompanyCertification } from '../modules/companies/entities/company-certification.entity';
import { CompanyCoverage } from '../modules/companies/entities/company-coverage.entity';
import { CompanyLocation } from '../modules/companies/entities/company-location.entity';
import { Company, CompanyStatus, CompanyType } from '../modules/companies/entities/company.entity';
import { ContractorPortfolioItem } from '../modules/contractors/entities/contractor-portfolio-item.entity';
import { ContractorService, ContractorServiceStatus } from '../modules/contractors/entities/contractor-service.entity';
import { ContractorSpecialty } from '../modules/contractors/entities/contractor-specialty.entity';
import { Message } from '../modules/messaging/entities/message.entity';
import { MessageThread, MessageThreadStatus } from '../modules/messaging/entities/message-thread.entity';
import { Notification, NotificationStatus } from '../modules/notifications/entities/notification.entity';
import { CompanyProductAvailability, AvailabilityStatus } from '../modules/products/entities/company-product-availability.entity';
import { CompanyProductPrice } from '../modules/products/entities/company-product-price.entity';
import { CompanyProduct, CompanyProductStatus } from '../modules/products/entities/company-product.entity';
import { ProductCategory } from '../modules/products/entities/product-category.entity';
import { ProductMaster, ProductStatus } from '../modules/products/entities/product-master.entity';
import { QuoteRequest, QuoteRequestStatus } from '../modules/quotes/entities/quote-request.entity';
import { QuoteResponse, QuoteResponseStatus } from '../modules/quotes/entities/quote-response.entity';
import { ReputationScore } from '../modules/reviews/entities/reputation-score.entity';
import { Review, ReviewStatus } from '../modules/reviews/entities/review.entity';
import { ReviewTargetType } from '../modules/reviews/entities/review-target-type.enum';
import { CompanySubscription, CompanySubscriptionStatus } from '../modules/subscriptions/entities/company-subscription.entity';
import { SubscriptionPlan, SubscriptionPlanStatus } from '../modules/subscriptions/entities/subscription-plan.entity';
import { SupportTicket, SupportTicketPriority, SupportTicketStatus } from '../modules/support/entities/support-ticket.entity';
import { UserProfile } from '../modules/users/entities/user-profile.entity';
import { UserStatus, UserType, User } from '../modules/users/entities/user.entity';
import { UsersService } from '../modules/users/users.service';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule, { logger: false });

  const usersService = app.get(UsersService);
  const userRepository = app.get<Repository<User>>(getRepositoryToken(User));
  const profileRepository = app.get<Repository<UserProfile>>(getRepositoryToken(UserProfile));
  const companyRepository = app.get<Repository<Company>>(getRepositoryToken(Company));
  const locationRepository = app.get<Repository<CompanyLocation>>(getRepositoryToken(CompanyLocation));
  const coverageRepository = app.get<Repository<CompanyCoverage>>(getRepositoryToken(CompanyCoverage));
  const certificationRepository = app.get<Repository<CompanyCertification>>(getRepositoryToken(CompanyCertification));
  const badgeRepository = app.get<Repository<CompanyBadge>>(getRepositoryToken(CompanyBadge));
  const categoryRepository = app.get<Repository<ProductCategory>>(getRepositoryToken(ProductCategory));
  const productRepository = app.get<Repository<ProductMaster>>(getRepositoryToken(ProductMaster));
  const companyProductRepository = app.get<Repository<CompanyProduct>>(getRepositoryToken(CompanyProduct));
  const priceRepository = app.get<Repository<CompanyProductPrice>>(getRepositoryToken(CompanyProductPrice));
  const availabilityRepository = app.get<Repository<CompanyProductAvailability>>(getRepositoryToken(CompanyProductAvailability));
  const specialtyRepository = app.get<Repository<ContractorSpecialty>>(getRepositoryToken(ContractorSpecialty));
  const portfolioRepository = app.get<Repository<ContractorPortfolioItem>>(getRepositoryToken(ContractorPortfolioItem));
  const serviceRepository = app.get<Repository<ContractorService>>(getRepositoryToken(ContractorService));
  const quoteRequestRepository = app.get<Repository<QuoteRequest>>(getRepositoryToken(QuoteRequest));
  const quoteResponseRepository = app.get<Repository<QuoteResponse>>(getRepositoryToken(QuoteResponse));
  const threadRepository = app.get<Repository<MessageThread>>(getRepositoryToken(MessageThread));
  const messageRepository = app.get<Repository<Message>>(getRepositoryToken(Message));
  const reviewRepository = app.get<Repository<Review>>(getRepositoryToken(Review));
  const reputationRepository = app.get<Repository<ReputationScore>>(getRepositoryToken(ReputationScore));
  const notificationRepository = app.get<Repository<Notification>>(getRepositoryToken(Notification));
  const supportRepository = app.get<Repository<SupportTicket>>(getRepositoryToken(SupportTicket));
  const planRepository = app.get<Repository<SubscriptionPlan>>(getRepositoryToken(SubscriptionPlan));
  const subscriptionRepository = app.get<Repository<CompanySubscription>>(getRepositoryToken(CompanySubscription));
  const cartRepository = app.get<Repository<Cart>>(getRepositoryToken(Cart));
  const cartItemRepository = app.get<Repository<CartItem>>(getRepositoryToken(CartItem));

  let contractor = await userRepository.findOne({ where: { email: 'contratista@ferremarket.test' } });
  if (!contractor) {
    contractor = await usersService.create({
      email: 'contratista@ferremarket.test',
      password: 'Ferre1234',
      fullName: 'Carlos Rodriguez',
      phone: '+57 300 000 0001',
      userType: UserType.CONTRACTOR,
    });
  }
  contractor.status = UserStatus.ACTIVE;
  await userRepository.save(contractor);

  let storeUser = await userRepository.findOne({ where: { email: 'ferreteria@ferremarket.test' } });
  if (!storeUser) {
    storeUser = await usersService.create({
      email: 'ferreteria@ferremarket.test',
      password: 'Ferre1234',
      fullName: 'Ferreteria Pro SRL',
      phone: '+57 300 000 0002',
      userType: UserType.HARDWARE_STORE,
    });
  }
  storeUser.status = UserStatus.ACTIVE;
  await userRepository.save(storeUser);

  const contractorProfile = await profileRepository.findOne({ where: { user: { id: contractor.id } } });
  if (contractorProfile) {
    contractorProfile.bio = 'Especialista en obras civiles y mantenimientos técnicos.';
    contractorProfile.city = 'Bogota';
    contractorProfile.state = 'Cundinamarca';
    contractorProfile.country = 'Colombia';
    await profileRepository.save(contractorProfile);
  }

  let company = await companyRepository.findOne({ where: { owner: { id: storeUser.id } } });
  if (!company) {
    company = await companyRepository.save(
      companyRepository.create({
        owner: { id: storeUser.id },
        name: 'Ferreteria Pro SRL',
        legalName: 'Ferreteria Pro SRL',
        companyType: CompanyType.HARDWARE_STORE,
        email: 'ventas@ferreteriapro.test',
        phone: '+57 300 000 0002',
        description: 'Proveedor ferretero con catalogo industrial y despacho local.',
        status: CompanyStatus.PUBLISHED,
      }),
    );
  }

  if (!(await locationRepository.findOne({ where: { company: { id: company.id }, city: 'Bogota' } }))) {
    await locationRepository.save(
      locationRepository.create({
        company: { id: company.id },
        country: 'Colombia',
        state: 'Cundinamarca',
        city: 'Bogota',
        address: 'Calle 100 # 10-20',
        isMain: true,
      }),
    );
  }

  if (!(await coverageRepository.findOne({ where: { company: { id: company.id }, city: 'Bogota' } }))) {
    await coverageRepository.save(
      coverageRepository.create({
        company: { id: company.id },
        country: 'Colombia',
        state: 'Cundinamarca',
        city: 'Bogota',
        deliveryAvailable: true,
      }),
    );
  }

  if (!(await certificationRepository.findOne({ where: { company: { id: company.id }, name: 'ISO 9001' } }))) {
    await certificationRepository.save(
      certificationRepository.create({
        company: { id: company.id },
        name: 'ISO 9001',
        issuer: 'ICONTEC',
        issuedAt: new Date('2024-01-01'),
        expiresAt: new Date('2026-01-01'),
      }),
    );
  }

  if (!(await badgeRepository.findOne({ where: { company: { id: company.id }, badgeType: 'verified' as never } }))) {
    await badgeRepository.save(
      badgeRepository.create({
        company: { id: company.id },
        badgeType: 'verified' as never,
        assignedAt: new Date(),
      }),
    );
  }

  const categorySeeds = [
    { name: 'Herramientas electricas', slug: 'herramientas-electricas' },
    { name: 'Herramientas manuales', slug: 'herramientas-manuales' },
    { name: 'Materiales de construccion', slug: 'materiales-construccion' },
    { name: 'Pinturas y acabados', slug: 'pinturas-acabados' },
  ];

  for (const seedItem of categorySeeds) {
    if (!(await categoryRepository.findOne({ where: { slug: seedItem.slug } }))) {
      await categoryRepository.save(categoryRepository.create(seedItem));
    }
  }

  const toolsCategory = await categoryRepository.findOneOrFail({ where: { slug: 'herramientas-electricas' } });
  const materialsCategory = await categoryRepository.findOneOrFail({ where: { slug: 'materiales-construccion' } });

  const productSeeds = [
    { sku: 'FER-001', name: 'Taladro Percutor 20V', slug: 'taladro-percutor-20v', categoryId: toolsCategory.id },
    { sku: 'FER-002', name: 'Rotomartillo SDS Plus', slug: 'rotomartillo-sds-plus', categoryId: toolsCategory.id },
    { sku: 'FER-003', name: 'Cemento Gris Tipo I', slug: 'cemento-gris-tipo-i', categoryId: materialsCategory.id },
  ];

  for (const seedItem of productSeeds) {
    if (!(await productRepository.findOne({ where: { sku: seedItem.sku } }))) {
      await productRepository.save(
        productRepository.create({
          sku: seedItem.sku,
          name: seedItem.name,
          slug: seedItem.slug,
          unitOfMeasure: 'unidad',
          category: { id: seedItem.categoryId },
          status: ProductStatus.PUBLISHED,
        }),
      );
    }
  }

  const seededProducts = await productRepository.find();
  for (const product of seededProducts) {
    let companyProduct = await companyProductRepository.findOne({ where: { company: { id: company.id }, product: { id: product.id } } });
    if (!companyProduct) {
      companyProduct = await companyProductRepository.save(
        companyProductRepository.create({
          company: { id: company.id },
          product: { id: product.id },
          status: CompanyProductStatus.PUBLISHED,
          notes: 'Producto de prueba para flujos conectados.',
        }),
      );
    }

    if (!(await priceRepository.findOne({ where: { companyProduct: { id: companyProduct.id } } }))) {
      await priceRepository.save(
        priceRepository.create({
          companyProduct: { id: companyProduct.id },
          price: '199000',
          currency: 'COP',
        }),
      );
    }

    if (!(await availabilityRepository.findOne({ where: { companyProduct: { id: companyProduct.id } } }))) {
      await availabilityRepository.save(
        availabilityRepository.create({
          companyProduct: { id: companyProduct.id },
          availabilityStatus: AvailabilityStatus.IN_STOCK,
        }),
      );
    }
  }

  if (!(await specialtyRepository.findOne({ where: { contractor: { id: contractor.id }, title: 'Electricidad' } }))) {
    await specialtyRepository.save(
      specialtyRepository.create({
        contractor: { id: contractor.id },
        title: 'Electricidad',
        level: 'experto',
        yearsExperience: 8,
        skillsJson: ['Tableros', 'Cableado', 'Mantenimiento'],
        documentsJson: [{ title: 'Licencia electricista.pdf' }],
      }),
    );
  }

  if (!(await portfolioRepository.findOne({ where: { contractor: { id: contractor.id }, title: 'Remodelacion Planta Norte' } }))) {
    await portfolioRepository.save(
      portfolioRepository.create({
        contractor: { id: contractor.id },
        title: 'Remodelacion Planta Norte',
        category: 'industrial',
        description: 'Proyecto de prueba para visualizar portafolio conectado.',
        featured: true,
        completedAt: new Date('2024-10-10'),
      }),
    );
  }

  if (!(await serviceRepository.findOne({ where: { contractor: { id: contractor.id }, title: 'Mantenimiento electrico' } }))) {
    await serviceRepository.save(
      serviceRepository.create({
        contractor: { id: contractor.id },
        category: 'instalaciones',
        title: 'Mantenimiento electrico',
        description: 'Servicio de prueba para contratista.',
        priceFrom: '150000',
        priceLabel: 'Desde',
        unitLabel: 'servicio',
        status: ContractorServiceStatus.PUBLISHED,
        isVisible: true,
      }),
    );
  }

  let quoteRequest = await quoteRequestRepository.findOne({ where: { requester: { id: contractor.id }, title: 'Solicitud de materiales base' } });
  if (!quoteRequest) {
    quoteRequest = await quoteRequestRepository.save(
      quoteRequestRepository.create({
        requester: { id: contractor.id },
        title: 'Solicitud de materiales base',
        description: 'Solicitud de prueba para los flujos de cotizacion.',
        deliveryCity: 'Bogota',
        status: QuoteRequestStatus.OPEN,
      }),
    );
  }

  if (!(await quoteResponseRepository.findOne({ where: { quoteRequest: { id: quoteRequest.id }, company: { id: company.id } } }))) {
    await quoteResponseRepository.save(
      quoteResponseRepository.create({
        quoteRequest: { id: quoteRequest.id },
        company: { id: company.id },
        message: 'Cotizacion inicial enviada para flujo de prueba.',
        status: QuoteResponseStatus.SENT,
        respondedAt: new Date(),
      }),
    );
  }

  let thread = await threadRepository.findOne({ where: { subject: 'Hilo demo contratista' } });
  if (!thread) {
    thread = await threadRepository.save(
      threadRepository.create({ subject: 'Hilo demo contratista', status: MessageThreadStatus.OPEN }),
    );
  }

  if (!(await messageRepository.findOne({ where: { thread: { id: thread.id }, body: 'Hola, este es un mensaje de prueba.' } }))) {
    await messageRepository.save(
      messageRepository.create({
        thread: { id: thread.id },
        sender: { id: contractor.id },
        body: 'Hola, este es un mensaje de prueba.',
      }),
    );
  }

  if (!(await reviewRepository.findOne({ where: { targetType: ReviewTargetType.CONTRACTOR, targetId: contractor.id } }))) {
    await reviewRepository.save(
      reviewRepository.create({
        author: { id: storeUser.id },
        targetType: ReviewTargetType.CONTRACTOR,
        targetId: contractor.id,
        rating: 5,
        title: 'Excelente servicio',
        comment: 'Contratista de prueba con excelente respuesta.',
        status: ReviewStatus.PUBLISHED,
      }),
    );
  }

  if (!(await reviewRepository.findOne({ where: { targetType: ReviewTargetType.COMPANY, targetId: company.id } }))) {
    await reviewRepository.save(
      reviewRepository.create({
        author: { id: contractor.id },
        targetType: ReviewTargetType.COMPANY,
        targetId: company.id,
        rating: 4,
        title: 'Buen proveedor',
        comment: 'Empresa de prueba con tiempos correctos.',
        status: ReviewStatus.PUBLISHED,
      }),
    );
  }

  await reputationRepository.save(
    reputationRepository.create({
      targetType: ReviewTargetType.CONTRACTOR,
      targetId: contractor.id,
      averageRating: '5.00',
      totalReviews: 1,
      lastCalculatedAt: new Date(),
    }),
  );

  await reputationRepository.save(
    reputationRepository.create({
      targetType: ReviewTargetType.COMPANY,
      targetId: company.id,
      averageRating: '4.00',
      totalReviews: 1,
      lastCalculatedAt: new Date(),
    }),
  );

  if (!(await notificationRepository.findOne({ where: { user: { id: contractor.id }, title: 'Nueva solicitud cargada' } }))) {
    await notificationRepository.save(
      notificationRepository.create({
        user: { id: contractor.id },
        type: 'quote',
        title: 'Nueva solicitud cargada',
        body: 'Se genero una solicitud de prueba para tus flujos.',
        status: NotificationStatus.PENDING,
      }),
    );
  }

  if (!(await supportRepository.findOne({ where: { user: { id: contractor.id }, subject: 'Ticket demo' } }))) {
    await supportRepository.save(
      supportRepository.create({
        user: { id: contractor.id },
        subject: 'Ticket demo',
        description: 'Ticket de prueba para verificar soporte.',
        category: 'Soporte Tecnico',
        priority: SupportTicketPriority.MEDIUM,
        status: SupportTicketStatus.OPEN,
      }),
    );
  }

  let plan = await planRepository.findOne({ where: { code: 'PRO' } });
  if (!plan) {
    plan = await planRepository.save(
      planRepository.create({
        name: 'Plan Profesional',
        code: 'PRO',
        priceMonthly: '45000',
        priceYearly: '450000',
        featuresJson: ['Publicaciones ilimitadas', 'Soporte prioritario'],
        limitsJson: { products: 999 },
        status: SubscriptionPlanStatus.ACTIVE,
      }),
    );
  }

  if (!(await subscriptionRepository.findOne({ where: { company: { id: company.id } } }))) {
    await subscriptionRepository.save(
      subscriptionRepository.create({
        company: { id: company.id },
        plan: { id: plan.id },
        status: CompanySubscriptionStatus.ACTIVE,
        startedAt: new Date(),
        currentPeriodEnd: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
      }),
    );
  }

  let cart = await cartRepository.findOne({ where: { user: { id: contractor.id } } });
  if (!cart) {
    cart = await cartRepository.save(cartRepository.create({ user: { id: contractor.id } }));
  }

  const firstProduct = seededProducts[0];
  if (firstProduct && !(await cartItemRepository.findOne({ where: { cart: { id: cart.id }, product: { id: firstProduct.id } } }))) {
    await cartItemRepository.save(
      cartItemRepository.create({
        cart: { id: cart.id },
        product: { id: firstProduct.id },
        quantity: 2,
      }),
    );
  }

  await app.close();
  console.log('Seed completado correctamente.');
}

void seed();

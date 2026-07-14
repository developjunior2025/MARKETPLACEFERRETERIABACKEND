import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QuotesService } from './quotes.service';
import { QuotesController } from './quotes.controller';
import { QuoteRequest } from './entities/quote-request.entity';
import { QuoteRequestLine } from './entities/quote-request-line.entity';
import { QuoteResponse } from './entities/quote-response.entity';
import { QuoteComparison } from './entities/quote-comparison.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      QuoteRequest,
      QuoteRequestLine,
      QuoteResponse,
      QuoteComparison,
    ]),
  ],
  controllers: [QuotesController],
  providers: [QuotesService],
  exports: [TypeOrmModule, QuotesService],
})
export class QuotesModule {}

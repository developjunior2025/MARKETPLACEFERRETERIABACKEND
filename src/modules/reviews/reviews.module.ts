import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReviewsService } from './reviews.service';
import { ReviewsController } from './reviews.controller';
import { Review } from './entities/review.entity';
import { ReputationScore } from './entities/reputation-score.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Review, ReputationScore])],
  controllers: [ReviewsController],
  providers: [ReviewsService],
  exports: [TypeOrmModule, ReviewsService],
})
export class ReviewsModule {}

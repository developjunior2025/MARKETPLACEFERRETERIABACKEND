import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review, ReviewStatus } from './entities/review.entity';
import { ReputationScore } from './entities/reputation-score.entity';
import { ReviewTargetType } from './entities/review-target-type.enum';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private readonly reviewRepository: Repository<Review>,
    @InjectRepository(ReputationScore)
    private readonly reputationRepository: Repository<ReputationScore>,
  ) {}

  create(dto: CreateReviewDto): Promise<Review> {
    const review = this.reviewRepository.create({
      targetType: dto.targetType,
      targetId: dto.targetId,
      rating: dto.rating,
      title: dto.title,
      comment: dto.comment,
      author: { id: dto.authorUserId },
    });
    return this.reviewRepository.save(review);
  }

  findByTarget(
    targetType: ReviewTargetType,
    targetId: number,
  ): Promise<Review[]> {
    return this.reviewRepository.find({
      where: { targetType, targetId },
      relations: { author: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Review> {
    const review = await this.reviewRepository.findOne({ where: { id } });
    if (!review) {
      throw new NotFoundException(`Reseña ${id} no encontrada`);
    }
    return review;
  }

  async update(id: number, dto: UpdateReviewDto): Promise<Review> {
    const review = await this.findOne(id);
    review.status = dto.status;
    const saved = await this.reviewRepository.save(review);
    if (dto.status === ReviewStatus.PUBLISHED) {
      await this.recalculateReputation(review.targetType, review.targetId);
    }
    return saved;
  }

  async getReputation(
    targetType: ReviewTargetType,
    targetId: number,
  ): Promise<ReputationScore> {
    const score = await this.reputationRepository.findOne({
      where: { targetType, targetId },
    });
    if (!score) {
      throw new NotFoundException(
        `No hay reputación calculada para ${targetType} ${targetId}`,
      );
    }
    return score;
  }

  private async recalculateReputation(
    targetType: ReviewTargetType,
    targetId: number,
  ): Promise<ReputationScore> {
    const publishedReviews = await this.reviewRepository.find({
      where: { targetType, targetId, status: ReviewStatus.PUBLISHED },
    });
    const totalReviews = publishedReviews.length;
    const averageRating = totalReviews
      ? publishedReviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews
      : 0;

    let score = await this.reputationRepository.findOne({
      where: { targetType, targetId },
    });
    if (!score) {
      score = this.reputationRepository.create({ targetType, targetId });
    }
    score.averageRating = averageRating.toFixed(2);
    score.totalReviews = totalReviews;
    score.lastCalculatedAt = new Date();
    return this.reputationRepository.save(score);
  }
}

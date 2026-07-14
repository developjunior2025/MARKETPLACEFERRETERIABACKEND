import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MessagingService } from './messaging.service';
import { MessagingController } from './messaging.controller';
import { MessageThread } from './entities/message-thread.entity';
import { Message } from './entities/message.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MessageThread, Message])],
  controllers: [MessagingController],
  providers: [MessagingService],
  exports: [TypeOrmModule, MessagingService],
})
export class MessagingModule {}

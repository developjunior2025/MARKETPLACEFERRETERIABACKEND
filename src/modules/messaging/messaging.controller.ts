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
import { MessagingService } from './messaging.service';
import { CreateMessageThreadDto } from './dto/create-message-thread.dto';
import { UpdateMessageThreadDto } from './dto/update-message-thread.dto';
import { CreateMessageDto } from './dto/create-message.dto';

@Controller('message-threads')
export class MessagingController {
  constructor(private readonly messagingService: MessagingService) {}

  @Post()
  createThread(@Body() dto: CreateMessageThreadDto) {
    return this.messagingService.createThread(dto);
  }

  @Get()
  findAllThreads(
    @Query('senderUserId') senderUserId?: string,
    @Query('companyId') companyId?: string,
  ) {
    if (companyId) {
      return this.messagingService.findThreadsByCompany(Number(companyId));
    }
    return this.messagingService.findAllThreads(
      senderUserId ? Number(senderUserId) : undefined,
    );
  }

  @Get(':id')
  findThread(@Param('id', ParseIntPipe) id: number) {
    return this.messagingService.findThread(id);
  }

  @Patch(':id')
  updateThread(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateMessageThreadDto,
  ) {
    return this.messagingService.updateThread(id, dto);
  }

  @Post(':id/messages')
  addMessage(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateMessageDto,
  ) {
    return this.messagingService.addMessage(id, dto);
  }

  @Get(':id/messages')
  listMessages(@Param('id', ParseIntPipe) id: number) {
    return this.messagingService.listMessages(id);
  }
}

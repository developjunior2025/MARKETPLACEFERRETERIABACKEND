import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { MessageThread } from './entities/message-thread.entity';
import { Message } from './entities/message.entity';
import { CreateMessageThreadDto } from './dto/create-message-thread.dto';
import { UpdateMessageThreadDto } from './dto/update-message-thread.dto';
import { CreateMessageDto } from './dto/create-message.dto';

@Injectable()
export class MessagingService {
  constructor(
    @InjectRepository(MessageThread)
    private readonly threadRepository: Repository<MessageThread>,
    @InjectRepository(Message)
    private readonly messageRepository: Repository<Message>,
  ) {}

  createThread(dto: CreateMessageThreadDto): Promise<MessageThread> {
    const thread = this.threadRepository.create({
      subject: dto.subject,
      relatedQuoteRequest: dto.relatedQuoteRequestId
        ? { id: dto.relatedQuoteRequestId }
        : undefined,
      relatedContactRequest: dto.relatedContactRequestId
        ? { id: dto.relatedContactRequestId }
        : undefined,
    });
    return this.threadRepository.save(thread);
  }

  async findAllThreads(senderUserId?: number): Promise<MessageThread[]> {
    if (!senderUserId) {
      return this.threadRepository.find({
        relations: { relatedQuoteRequest: true, relatedContactRequest: true },
        order: { createdAt: 'DESC' },
      });
    }

    const messages = await this.messageRepository.find({
      where: { sender: { id: senderUserId } },
      relations: { thread: true },
      order: { createdAt: 'DESC' },
    });

    const threadIds = Array.from(
      new Set(messages.map((message) => message.thread?.id).filter(Boolean)),
    );

    if (threadIds.length === 0) {
      return [];
    }

    return this.threadRepository.find({
      where: { id: In(threadIds) },
      relations: { relatedQuoteRequest: true, relatedContactRequest: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findThread(id: number): Promise<MessageThread> {
    const thread = await this.threadRepository.findOne({ where: { id } });
    if (!thread) {
      throw new NotFoundException(`Conversación ${id} no encontrada`);
    }
    return thread;
  }

  async updateThread(
    id: number,
    dto: UpdateMessageThreadDto,
  ): Promise<MessageThread> {
    const thread = await this.findThread(id);
    thread.status = dto.status;
    return this.threadRepository.save(thread);
  }

  async addMessage(threadId: number, dto: CreateMessageDto): Promise<Message> {
    await this.findThread(threadId);
    const message = this.messageRepository.create({
      body: dto.body,
      thread: { id: threadId },
      sender: { id: dto.senderUserId },
    });
    return this.messageRepository.save(message);
  }

  listMessages(threadId: number): Promise<Message[]> {
    return this.messageRepository.find({
      where: { thread: { id: threadId } },
      relations: { sender: true },
      order: { createdAt: 'ASC' },
    });
  }
}

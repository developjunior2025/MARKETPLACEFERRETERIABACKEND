import { IsInt, IsString } from 'class-validator';

export class CreateMessageDto {
  @IsInt()
  senderUserId: number;

  @IsString()
  body: string;
}

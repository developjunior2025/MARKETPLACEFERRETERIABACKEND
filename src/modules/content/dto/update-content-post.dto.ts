import { PartialType } from '@nestjs/mapped-types';
import { CreateContentPostDto } from './create-content-post.dto';

export class UpdateContentPostDto extends PartialType(CreateContentPostDto) {}

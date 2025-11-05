import { PartialType } from '@nestjs/swagger';
import { CreateLeiDto } from './create-lei.dto';

export class UpdateLeiDto extends PartialType(CreateLeiDto) {}

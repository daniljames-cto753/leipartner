import { UseGuards, applyDecorators } from '@nestjs/common';
import { ClientKeyGuard} from '../guards/client-key.guard';

export function isClient() {
  return applyDecorators(UseGuards(ClientKeyGuard));
}

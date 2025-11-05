import { UseGuards, applyDecorators } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Auth } from './auth.decorator';

export function isPermitted() {
  return applyDecorators(
    Auth(),
    UseGuards(AuthGuard(['permitted', 'admin']))
  );
}

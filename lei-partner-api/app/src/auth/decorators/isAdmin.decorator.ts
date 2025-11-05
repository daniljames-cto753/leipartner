import { ApiBearerAuth, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { UseGuards, applyDecorators } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Auth } from './auth.decorator';

export function isAdmin() {
  return applyDecorators(
    Auth(),
    UseGuards(AuthGuard('admin'))
  );
}

import { UseGuards, applyDecorators } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AccessType } from '../../commons/enums/access-type.enum';

export function Web(accessType: AccessType, ...additionalDecorators: Function[]) {
  const decorators = [];

  if (accessType === AccessType.ADMIN) {
    decorators.push(UseGuards(AuthGuard('admin-key')));
  } else if (accessType === AccessType.CLIENT) {
    decorators.push(UseGuards(AuthGuard('client-key')));
  } else if (accessType === AccessType.MIX) {
    decorators.push(UseGuards(AuthGuard(['admin-key', 'client-key'])));
  }

  if (additionalDecorators) {
    additionalDecorators.forEach((additionalDecorator) =>
      decorators.push(additionalDecorator()),
    );
  }

  return applyDecorators(...decorators);
}

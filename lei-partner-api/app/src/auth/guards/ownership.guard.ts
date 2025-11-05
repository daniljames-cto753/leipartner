import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-custom';
import { Lei } from '../../lei/entities/lei.entity';
import { LeiService } from '../../lei/service/lei.service';
import { ForbiddenException, Injectable } from '@nestjs/common';

@Injectable()
export class OwnershipGuard extends PassportStrategy(Strategy, 'ownership') {
  constructor(private readonly leiService: LeiService) {
    super();
  }

  async validate(req) {
    const user = req.user;
    const leiId = req.params?.id;

    const lei: Lei = await this.leiService.findOne(leiId);

    return req.user;
  }
}

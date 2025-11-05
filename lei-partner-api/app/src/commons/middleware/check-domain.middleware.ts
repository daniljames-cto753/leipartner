import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { config } from 'dotenv';
import * as process from 'process';
config();
@Injectable()
export class CheckDomainMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const allowedDomains = [
      process.env.FRONT_URL,
      process.env.LOCAL_FRONT_URL,
      process.env.ADMIN_URL,
    ];

    if (!req.headers.origin || process.env.APP_MODE !== 'Production') {
      return next();
    }

    // const isDomainAllowed = allowedDomains.some((domain) =>
    //   req.headers.origin?.includes(domain),
    // );

    // if (!isDomainAllowed) {
    //   return res.status(403).json({ error: 'Forbidden' });
    // }

    next();
  }
}

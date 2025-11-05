import { Controller, Get } from '@nestjs/common';
import { MailService } from './mail.service';
import { ApiTags } from '@nestjs/swagger';

@Controller('mail')
@ApiTags('Mail Controller')
export class MailController {
  constructor(private mailService: MailService) {}

  @Get()
  async testMail() {
    return await this.mailService.sendOrderStatus(
      'natigmaderov@gmail.com',
      {},
      true,
      'en',
    );
  }
}

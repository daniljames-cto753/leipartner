import { Module } from '@nestjs/common';
import { ContactController } from './controller/contact.controller';
import { ContactService } from './service/contact.service';
import { MailService } from 'src/mail/mail.service';

@Module({
  controllers: [ContactController],
  providers: [ContactService, MailService],
})
export class ContactModule {}

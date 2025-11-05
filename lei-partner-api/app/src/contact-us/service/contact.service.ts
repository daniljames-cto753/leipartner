import { Injectable } from '@nestjs/common';
import { ContactUsDto } from '../dto/contact.dto';
import { MailService } from 'src/mail/mail.service';

@Injectable()
export class ContactService {
  constructor(private readonly mailService: MailService) {}

  async sendContactFormEmail(contactUsDto: ContactUsDto): Promise<void> {
    const emailSubject =
      contactUsDto?.subject ??
      `New Contact Form Submission from ${contactUsDto.firstName} ${contactUsDto.lastName} ${contactUsDto.email}`;
    const emailBody = `
      You have received a new contact form submission:

      Name: ${contactUsDto.firstName} ${contactUsDto.lastName}
      Email: ${contactUsDto.email}
      Phone: ${contactUsDto.phone ? contactUsDto.phone : 'N/A'}
      Subject: ${contactUsDto.subject}
      Message: ${contactUsDto.message}
    `;

    await this.mailService.contactUsMail(emailBody, emailSubject);
  }
}

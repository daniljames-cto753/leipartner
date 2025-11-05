import { Body, Controller, Post } from '@nestjs/common';
import { ContactUsDto } from '../dto/contact.dto';
import { ContactService } from '../service/contact.service';

@Controller('v1/contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}
  @Post()
  async submitContactForm(
    @Body() contactUsDto: ContactUsDto,
  ): Promise<{ message: string }> {
    await this.contactService.sendContactFormEmail(contactUsDto);
    return { message: 'Form submitted successfully' };
  }
}

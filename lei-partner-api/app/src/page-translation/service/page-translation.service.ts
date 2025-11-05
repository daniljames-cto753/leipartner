import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Language } from '../../language/entities/language.entity';
import { LanguageService } from '../../language/service/language.service';
import { CreatePageTranslationDto } from '../dto/create-page-translation.dto';
import { PageTranslationQueryDto } from '../dto/page-translation-query.dto';
import { UpdatePageTranslationDto } from '../dto/update-page-translation.dto';
import { PageTranslation } from '../entities/page-translation.entity';

@Injectable()
export class PageTranslationService {
  constructor(
    @InjectRepository(PageTranslation)
    private readonly pagetranslationRepository: Repository<PageTranslation>,
    private readonly languageService: LanguageService,
    // private readonly customRedisService: CustomRedisService,
  ) {}

  async create(createPageTranslationDto: CreatePageTranslationDto) {
    const language: Language = await this.languageService.findByCode(
      createPageTranslationDto.languageCode,
    );

    const existsPageTranslation: boolean =
      await this.pagetranslationRepository.exist({
        where: {
          name: createPageTranslationDto.name,
          language: { code: createPageTranslationDto.languageCode },
        },
      });

    if (existsPageTranslation) {
      throw new BadRequestException(
        'Page translation with given name and language already exists.',
      );
    }

    const pageTranslation: PageTranslation =
      this.pagetranslationRepository.create(createPageTranslationDto);
    pageTranslation.language = language;

    return this.pagetranslationRepository.save(pageTranslation);
  }

  async findOne(pageTranslationQueryDto: PageTranslationQueryDto) {
    const pageTranslation: PageTranslation =
      await this.pagetranslationRepository.findOne({
        where: {
          name: pageTranslationQueryDto.name,
          language: { code: pageTranslationQueryDto.languageCode },
        },
      });
    if (!pageTranslation)
      throw new BadRequestException(
        "Page translation with given name and language doesn't exist.",
      );
    return pageTranslation;
  }

  async update(
    pageTranslationQueryDto: PageTranslationQueryDto,
    updatePageTranslationDto: UpdatePageTranslationDto,
  ) {
    const pageTranslation: PageTranslation = await this.findOne(
      pageTranslationQueryDto,
    );
    Object.assign(pageTranslation, updatePageTranslationDto);
    return await this.pagetranslationRepository.save(pageTranslation);
  }

  async delete(pageTranslationQueryDto: PageTranslationQueryDto) {
    const pageTranslation: PageTranslation = await this.findOne(
      pageTranslationQueryDto,
    );
    await this.pagetranslationRepository.delete({ id: pageTranslation.id });
  }

  async getAll(langCode: string) {
    return await this.pagetranslationRepository.find({
      where: { language: { code: langCode } },
    });
  }
}

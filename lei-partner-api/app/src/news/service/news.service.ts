import {
  BadRequestException,
  Injectable,
  StreamableFile,
} from '@nestjs/common';
import { CreateNewsDto } from '../dto/create-news.dto';
import { News } from '../entities/news.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, EntityManager, Repository } from 'typeorm';
import { LocaleService } from '../../locale/service/locale.service';
import { NewsLocalization } from '../entities/news-localization.entity';
import { User } from '../../user/entity/user.entity';
import { CreateNewsLocaleDto } from '../dto/create-news-locale.dto';
import { LanguageQueryDto } from '../../commons/dto/language-query.dto';
import { isLanguagePresent } from '../../commons/utils/language-present';
import { OnEvent } from '@nestjs/event-emitter';
import { Events } from '../../commons/constants/events.constant';
import { LanguageCreatedEvent } from '../../commons/events/language-created.event';
import { LanguageEnum } from '../../commons/enums/language.enum';
import { plainToInstance } from 'class-transformer';
import { UpdateNewsLocaleDto } from '../dto/update-news-locale.dto';
import { FilesRequestDto } from '../../commons/dto/files-request.dto';
import { FileService } from '../../file/file.service';
import { EntityType } from '../../commons/enums/entity-type.enum';
import { AccessType } from '../../commons/enums/access-type.enum';
import { Image } from '../entities/image.entity';

@Injectable()
export class NewsService {
  constructor(
    @InjectRepository(News) private readonly newsRepository: Repository<News>,
    @InjectRepository(NewsLocalization)
    private readonly newsLocalizationRepository: Repository<NewsLocalization>,
    @InjectRepository(Image)
    private readonly imageRepository: Repository<Image>,
    private readonly dataSource: DataSource,
    private readonly localeService: LocaleService,
    private readonly fileService: FileService,
  ) {}

  async findById(
    slug: string,
    languageQueryDto: LanguageQueryDto = null,
    req = null,
  ) {
    const news: News = await this.newsRepository.findOne({
      where: {
        slug: slug,
        // ...(req && req?.appMode !== AccessType.ADMIN
        //   ? { isPublished: true }
        //   : {}),
        ...(languageQueryDto
          ? { locales: { language: { code: languageQueryDto.languageCode } } }
          : {}),
      },
    });
    // const  news = await this.newsRepository.findOne({where:{slug:slug}})
    if (!news) {
      throw new BadRequestException(
        "News with given id/language doesn't exist.",
      );
    }
    return news;
  }

  async findAll(languageQueryDto: LanguageQueryDto, req) {
    const res = await this.newsRepository.find({
      where: {
        locales: { language: { code: languageQueryDto.languageCode } },
        ...(req && req?.appMode !== AccessType.ADMIN
          ? { isPublished: true }
          : {}),
      },
    });

    return res;
    // return await this.newsRepository.find({
    //   where: { locales: { language: { code: languageQueryDto.languageCode } } },
    // });
  }

  async findAllSlugs() {
    const news = await this.newsRepository.find({
      where: { isPublished: true },
      select: ['updatedAt', 'slug'],
      relations: ['locales', 'locales.language'],
    });

    return news.map((item) => ({
      updatedAt: item.updatedAt,
      slug: item.slug,
      locale: item.locales?.[0]?.language?.code?.toLowerCase() || null,
    }));
  }

  async create(user: User, createNewsDto: CreateNewsDto) {
    const newsObj: News = this.newsRepository.create(createNewsDto);
    newsObj.locales = [];
    newsObj.user = user;
    newsObj.slug = createNewsDto.slug;

    return await this.dataSource.transaction(
      async (entityManager: EntityManager) => {
        // Handle locales
        await Promise.all(
          createNewsDto.locales.map(async (locale) => {
            const localeObj = await this.localeService.create(
              locale,
              this.newsLocalizationRepository,
              entityManager,
            );
            newsObj.locales.push(localeObj as NewsLocalization);
          }),
        );

        return await entityManager.save(newsObj);
      },
    );
  }

  async uploadFiles(id: string, images: FilesRequestDto) {
    const news = await this.findById(id);
    await this.fileService.uploadFiles(images, EntityType.NEWS, id, {
      newsId: id,
    });
  }

  async addLocalization(
    newsId: string,
    createNewsLocaleDto: CreateNewsLocaleDto,
    entityManager: EntityManager = null,
  ) {
    const news: News = await this.findById(newsId);

    if (isLanguagePresent(createNewsLocaleDto.languageCode, news.locales)) {
      throw new BadRequestException(
        'Localization with given language already exists.',
      );
    }

    const locale = await this.localeService.create(
      createNewsLocaleDto,
      this.newsLocalizationRepository,
      entityManager,
    );

    news.locales.push(locale as NewsLocalization);
    if (entityManager) {
      return await entityManager.save(news);
    }
    return await this.newsRepository.save(news);
  }

  @OnEvent(Events.LANGUAGE_CREATED)
  async batchAddLocalization(languageCreatedPayload: LanguageCreatedEvent) {
    const newsArr: News[] = await this.newsRepository.find();

    try {
      return await this.dataSource.transaction(
        async (entityManager: EntityManager) => {
          return await Promise.all(
            newsArr.map(async (news: News) => {
              let createNewsLocaleDto: CreateNewsLocaleDto =
                new CreateNewsLocaleDto();

              const defaultValue: NewsLocalization = news.locales.find(
                (locale) => locale.language.code === LanguageEnum.EE,
              );

              if (defaultValue) {
                createNewsLocaleDto = plainToInstance(
                  CreateNewsLocaleDto,
                  defaultValue,
                  { excludeExtraneousValues: true },
                );
              }

              createNewsLocaleDto.languageCode =
                languageCreatedPayload.languageCode;

              await this.addLocalization(
                news.id,
                createNewsLocaleDto,
                entityManager,
              );
            }),
          );
        },
      );
    } catch (error) {
      console.error(error);
      throw new BadRequestException("Locales couldn't be created");
    }
  }

  async updateLocalization(
    slug: string,
    languageQueryDto: LanguageQueryDto,
    updateNewsLocaleDto: UpdateNewsLocaleDto,
  ) {
    const news: News = await this.findById(slug);
    if (!isLanguagePresent(languageQueryDto.languageCode, news.locales)) {
      throw new BadRequestException(
        "Localization with given language doesn't exist.",
      );
    }

    const locale: NewsLocalization =
      await this.newsLocalizationRepository.findOne({
        where: {
          news: { id: news.id },
          language: { code: languageQueryDto.languageCode },
        },
      });

    return await this.localeService.update<NewsLocalization>(
      locale,
      updateNewsLocaleDto,
      this.newsLocalizationRepository,
    );
  }

  async updateNews(slug: string, updatedSlug: string) {
    const news: News = await this.findById(slug);

    if (!news) {
      throw new BadRequestException("News with the given slug doesn't exist.");
    }

    news.slug = updatedSlug;

    return await this.newsRepository.save(news);
  }

  async deleteLocalization(newsId: string, languageQueryDto: LanguageQueryDto) {
    const news: News = await this.findById(newsId);
    if (!isLanguagePresent(languageQueryDto.languageCode, news.locales)) {
      throw new BadRequestException(
        "Localization with given language doesn't exist.",
      );
    }
    const localization = await this.newsLocalizationRepository.findOne({
      where: {
        news: { slug: newsId },
        language: { code: languageQueryDto.languageCode },
      },
    });
    await this.newsLocalizationRepository.delete({ id: localization.id });
  }

  async publish(newsId: string) {
    const news: News = await this.findById(newsId);
    news.isPublished = true;
    return await this.newsRepository.save(news);
  }

  async unPublish(newsId: string) {
    const news: News = await this.findById(newsId);
    news.isPublished = false;
    return await this.newsRepository.save(news);
  }

  async delete(newsId: string) {
    try {
      const news: News = await this.findById(newsId);

      // Delete related locales
      if (news.locales && news.locales.length > 0) {
        await Promise.all(
          news.locales.map(async (locale) => {
            await this.newsLocalizationRepository.delete({ id: locale.id });
          }),
        );
      }

      // Delete related images
      if (news.images && news.images.length > 0) {
        await Promise.all(
          news.images.map(async (image) => {
            await this.imageRepository.delete({ id: image.id });
          }),
        );
      }

      await this.newsRepository.delete({ id: news.id });
    } catch (err) {
      throw new BadRequestException(
        "This entity can't be deleted due to relations.",
      );
    }
  }
}

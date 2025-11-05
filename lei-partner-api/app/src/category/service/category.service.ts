import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from '../entities/category.entity';
import { DataSource, EntityManager, Repository } from 'typeorm';
import { CreateCategoryLocaleDto } from '../dto/create-category-locale.dto';
import { CategoryLocalization } from '../entities/category-localization.entity';
import { LocaleService } from '../../locale/service/locale.service';
import { isLanguagePresent } from '../../commons/utils/language-present';
import { LanguageQueryDto } from '../../commons/dto/language-query.dto';
import { UpdateCategoryLocaleDto } from '../dto/update-category-locale.dto';
import { CreateCategoryDto } from '../dto/create-category.dto';
import { OnEvent } from '@nestjs/event-emitter';
import { Events } from 'src/commons/constants/events.constant';
import { LanguageCreatedEvent } from 'src/commons/events/language-created.event';
import { LanguageEnum } from 'src/commons/enums/language.enum';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
    @InjectRepository(CategoryLocalization)
    private readonly categoryLocalizationRepository: Repository<CategoryLocalization>,
    private readonly localeService: LocaleService,
    private readonly dataSource: DataSource,
  ) {}

  async findAll(languageQueryDto: LanguageQueryDto) {
    const categories = await this.categoryRepository.find({
      where: {
        locales: { language: { code: languageQueryDto.languageCode } },
        items: {
          locales: { language: { code: languageQueryDto.languageCode } },
        },
      },
    });
    return categories;
  }

  async findById(id: string, languageQueryDto: LanguageQueryDto = null) {
    const category: Category = await this.categoryRepository.findOne({
      where: {
        id,
        ...(languageQueryDto
          ? { locales: { language: { code: languageQueryDto.languageCode } } }
          : {}),
      },
    });
    if (!category) {
      throw new BadRequestException(
        "Category with given id/language doesn't exist.",
      );
    }
    return category;
  }

  async create(createCategoryDto: CreateCategoryDto) {
    const categoryObj: Category = this.categoryRepository.create();
    categoryObj.locales = [];

    return await this.dataSource.transaction(
      async (entityManager: EntityManager) => {
        await Promise.all(
          createCategoryDto.locales.map(async (locale) => {
            const localeObj = await this.localeService.create(
              locale,
              this.categoryLocalizationRepository,
              entityManager,
            );
            categoryObj.locales.push(localeObj as CategoryLocalization);
          }),
        );

        return await entityManager.save(categoryObj);
      },
    );
  }

  async addLocalization(
    categoryId: string,
    createCategoryLocaleDto: CreateCategoryLocaleDto,
    entityManager: EntityManager = null,
  ) {
    const category: Category = await this.findById(categoryId);

    if (
      isLanguagePresent(createCategoryLocaleDto.languageCode, category.locales)
    ) {
      throw new BadRequestException(
        'Localization with given language already exists.',
      );
    }

    const locale = await this.localeService.create(
      createCategoryLocaleDto,
      this.categoryLocalizationRepository,
      entityManager,
    );

    category.locales.push(locale as CategoryLocalization);
    if (entityManager) {
      return await entityManager.save(category);
    }
    return await this.categoryRepository.save(category);
  }

  @OnEvent(Events.LANGUAGE_CREATED)
  async batchAddLocalization(languageCreatedPayload: LanguageCreatedEvent) {
    const categories: Category[] = await this.categoryRepository.find();

    try {
      return await this.dataSource.transaction(
        async (entityManager: EntityManager) => {
          return await Promise.all(
            categories.map(async (category: Category) => {
              let createCategoryLocale: CreateCategoryLocaleDto =
                new CreateCategoryLocaleDto();

              const defaultValue: CategoryLocalization = category.locales.find(
                (locale) => locale.language.code === LanguageEnum.EE,
              );

              if (defaultValue) {
                createCategoryLocale = plainToInstance(
                  CreateCategoryLocaleDto,
                  defaultValue,
                  { excludeExtraneousValues: true },
                );
              }

              createCategoryLocale.languageCode =
                languageCreatedPayload.languageCode;

              await this.addLocalization(
                category.id,
                createCategoryLocale,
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
    categoryId: string,
    languageQueryDto: LanguageQueryDto,
    updateCategoryLocaleDto: UpdateCategoryLocaleDto,
  ) {
    const category: Category = await this.findById(categoryId);
    if (!isLanguagePresent(languageQueryDto.languageCode, category.locales)) {
      throw new BadRequestException(
        "Localization with given language doesn't exist.",
      );
    }

    const locale: CategoryLocalization =
      await this.categoryLocalizationRepository.findOne({
        where: {
          category: { id: categoryId },
          language: { code: languageQueryDto.languageCode },
        },
      });

    return await this.localeService.update<CategoryLocalization>(
      locale,
      updateCategoryLocaleDto,
      this.categoryLocalizationRepository,
    );
  }
  async deleteLocalization(
    categoryId: string,
    languageQueryDto: LanguageQueryDto,
  ) {
    const category: Category = await this.findById(categoryId);
    if (!isLanguagePresent(languageQueryDto.languageCode, category.locales)) {
      throw new BadRequestException(
        "Localization with given language doesn't exist.",
      );
    }
    const localization = await this.categoryLocalizationRepository.findOne({
      where: {
        category: { id: categoryId },
        language: { code: languageQueryDto.languageCode },
      },
    });
    await this.categoryLocalizationRepository.delete({id:localization.id});
  }

  async delete(categoryId: string) {
    await this.findById(categoryId);
    await this.categoryRepository.delete({ id: categoryId });
  }
}

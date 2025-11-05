import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, EntityManager, Repository } from 'typeorm';
import { CreateItemLocaleDto } from '../dto/create-item-locale.dto';
import { LocaleService } from '../../locale/service/locale.service';
import { isLanguagePresent } from '../../commons/utils/language-present';
import { LanguageQueryDto } from '../../commons/dto/language-query.dto';
import { UpdateItemLocaleDto } from '../dto/update-item-locale.dto';
import { Item } from '../entities/item.entity';
import { ItemLocalization } from '../entities/item-localization.entity';
import { CreateItemDto } from '../dto/create-item.dto';
import { Category } from '../../category/entities/category.entity';
import { CategoryService } from '../../category/service/category.service';
import { OnEvent } from '@nestjs/event-emitter';
import { Events } from 'src/commons/constants/events.constant';
import { LanguageCreatedEvent } from 'src/commons/events/language-created.event';
import { LanguageEnum } from 'src/commons/enums/language.enum';
import { plainToInstance } from 'class-transformer';
import { UpdateItemDto } from '../dto/update-item.dto';
import { FilterItemDto } from '../dto/filter-item.dto';

@Injectable()
export class ItemService {
  constructor(
    @InjectRepository(Item) private readonly itemRepository: Repository<Item>,
    @InjectRepository(ItemLocalization)
    private readonly itemLocalizationRepository: Repository<ItemLocalization>,
    private readonly categoryService: CategoryService,
    private readonly localeService: LocaleService,
    private readonly dataSource: DataSource,
  ) {}

  async findAll(filterItemDto: FilterItemDto) {
    return await this.itemRepository.find({
      relations: { category: { locales: { language: true } } },
      where: {
        locales: { language: { code: filterItemDto.languageCode } },
        category: {
          id: filterItemDto.categoryId ? filterItemDto.categoryId : undefined,
          locales: { language: { code: filterItemDto.languageCode } },
        },
      },
    });
  }

  async findById(id: string, languageQueryDto: LanguageQueryDto = null) {
    const item: Item = await this.itemRepository.findOne({
      relations: { category: { locales: { language: true } } },
      where: {
        id,
        ...(languageQueryDto
          ? {
              locales: { language: { code: languageQueryDto.languageCode } },
              category: {
                locales: { language: { code: languageQueryDto.languageCode } },
              },
            }
          : {}),
      },
    });
    if (!item) {
      throw new BadRequestException(
        "Item with given id/language doesn't exist.",
      );
    }
    return item;
  }

  async create(createItemDto: CreateItemDto) {
    const itemObj: Item = this.itemRepository.create(createItemDto);
    const category: Category = await this.categoryService.findById(
      createItemDto.categoryId,
    );
    itemObj.locales = [];

    return await this.dataSource.transaction(
      async (entityManager: EntityManager) => {
        await Promise.all(
          createItemDto.locales.map(async (locale) => {
            const localeObj = await this.localeService.create(
              locale,
              this.itemLocalizationRepository,
              entityManager,
            );
            itemObj.locales.push(localeObj as ItemLocalization);
          }),
        );
        itemObj.category = category;
        return await entityManager.save(itemObj);
      },
    );
  }

  async update(id: string, updateItemDto: UpdateItemDto) {
    const item: Item = await this.findById(id);

    Object.assign(item, updateItemDto);

    return await this.itemRepository.save(item);
  }

  async addLocalization(
    itemId: string,
    createItemLocaleDto: CreateItemLocaleDto,
    entityManager: EntityManager = null,
  ) {
    const item: Item = await this.findById(itemId);

    if (isLanguagePresent(createItemLocaleDto.languageCode, item.locales)) {
      throw new BadRequestException(
        'Localization with given language already exists.',
      );
    }

    const locale = await this.localeService.create(
      createItemLocaleDto,
      this.itemLocalizationRepository,
      entityManager,
    );

    item.locales.push(locale as ItemLocalization);
    if (entityManager) {
      return await entityManager.save(item);
    }
    return await this.itemRepository.save(item);
  }

  @OnEvent(Events.LANGUAGE_CREATED)
  async batchAddLocalization(languageCreatedPayload: LanguageCreatedEvent) {
    const items: Item[] = await this.itemRepository.find();

    try {
      return await this.dataSource.transaction(
        async (entityManager: EntityManager) => {
          return await Promise.all(
            items.map(async (item: Item) => {
              let createItemLocaleDto: CreateItemLocaleDto =
                new CreateItemLocaleDto();

              const defaultValue: ItemLocalization = item.locales.find(
                (locale) => locale.language.code === LanguageEnum.EE,
              );

              if (defaultValue) {
                createItemLocaleDto = plainToInstance(
                  CreateItemLocaleDto,
                  defaultValue,
                  { excludeExtraneousValues: true },
                );
              }

              createItemLocaleDto.languageCode =
                languageCreatedPayload.languageCode;

              await this.addLocalization(
                item.id,
                createItemLocaleDto,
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
    itemId: string,
    languageQueryDto: LanguageQueryDto,
    updateItemLocaleDto: UpdateItemLocaleDto,
  ) {
    const item: Item = await this.findById(itemId);

    if (!isLanguagePresent(languageQueryDto.languageCode, item.locales)) {
      throw new BadRequestException(
        "Localization with given language doesn't exist.",
      );
    }

    const locale: ItemLocalization =
      await this.itemLocalizationRepository.findOne({
        where: {
          item: { id: itemId },
          language: { code: languageQueryDto.languageCode },
        },
      });
    return await this.localeService.update<ItemLocalization>(
      locale,
      updateItemLocaleDto,
      this.itemLocalizationRepository,
    );
  }
  async deleteLocalization(itemId: string, languageQueryDto: LanguageQueryDto) {
    const item: Item = await this.findById(itemId);

    if (!isLanguagePresent(languageQueryDto.languageCode, item.locales)) {
      throw new BadRequestException(
        "Localization with given language doesn't exist.",
      );
    }

    const localization = await this.itemLocalizationRepository.findOne({
      where: {
        item: { id: itemId },
        language: { code: languageQueryDto.languageCode },
      },
    });
    await this.itemLocalizationRepository.delete({ id: localization.id });
  }

  async delete(itemId: string) {
    try {
      const item: Item = await this.findById(itemId);
      await this.itemRepository.delete({ id: item.id });
    } catch (err) {
      throw new BadRequestException(
        "This entity can't be deleted due to relations.",
      );
    }
  }
}

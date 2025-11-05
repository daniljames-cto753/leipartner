import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, EntityManager, Repository } from 'typeorm';
import { LocaleService } from '../../locale/service/locale.service';
import { isLanguagePresent } from '../../commons/utils/language-present';
import { LanguageQueryDto } from '../../commons/dto/language-query.dto';
import { OnEvent } from '@nestjs/event-emitter';
import { Events } from 'src/commons/constants/events.constant';
import { LanguageCreatedEvent } from 'src/commons/events/language-created.event';
import { LanguageEnum } from 'src/commons/enums/language.enum';
import { plainToInstance } from 'class-transformer';
import { MenuItem } from '../entities/menu-item.entity';
import { MenuItemLocalization } from '../entities/menu-item-localization.entity';
import { CreateMenuItemDto } from '../dto/create-menu-item.dto';
import { CreateMenuItemLocaleDto } from '../dto/create-menu-item-locale.dto';
import { UpdateMenuItemLocaleDto } from '../dto/update-menu-item-locale.dto';
import { UpdateMenuItemDto } from '../dto/update-menu-item.dto';

@Injectable()
export class MenuItemService {
  constructor(
    @InjectRepository(MenuItem)
    private readonly menuItemRepository: Repository<MenuItem>,
    @InjectRepository(MenuItemLocalization)
    private readonly menuItemLocalizationRepository: Repository<MenuItemLocalization>,
    private readonly localeService: LocaleService,
    private readonly dataSource: DataSource,
  ) {}

  async findAll(languageQueryDto: LanguageQueryDto) {
    return await this.menuItemRepository.find({
      where: { locales: { language: { code: languageQueryDto.languageCode } } },
    });
  }

  async findById(id: string, languageQueryDto: LanguageQueryDto = null) {
    const menuItem: MenuItem = await this.menuItemRepository.findOne({
      where: {
        id,
        ...(languageQueryDto
          ? { locales: { language: { code: languageQueryDto.languageCode } } }
          : {}),
      },
    });
    if (!menuItem) {
      throw new BadRequestException(
        "MenuItem with given id/language doesn't exist.",
      );
    }
    return menuItem;
  }

  async create(createMenuItemDto: CreateMenuItemDto) {
    const menuItemObj: MenuItem = this.menuItemRepository.create(createMenuItemDto);
    menuItemObj.locales = [];
    return await this.dataSource.transaction(
      async (entityManager: EntityManager) => {
        await Promise.all(
          createMenuItemDto.locales.map(async (locale) => {
            const localeObj = await this.localeService.create(
              locale,
              this.menuItemLocalizationRepository,
              entityManager,
            );
            menuItemObj.locales.push(localeObj as MenuItemLocalization);
          }),
        );
        return await entityManager.save(menuItemObj);
      },
    );
  }

  async update(id: string, updateMenuItem: UpdateMenuItemDto){
    const item: MenuItem = await this.findById(id);

    Object.assign(item, updateMenuItem);

    return await this.menuItemRepository.save(item);
  }

  async addLocalization(
    menuItemId: string,
    createMenuItemLocaleDto: CreateMenuItemLocaleDto,
    entityManager: EntityManager = null
  ) {
    const menuItem: MenuItem = await this.findById(menuItemId);

    if (isLanguagePresent(createMenuItemLocaleDto.languageCode, menuItem.locales)) {
      throw new BadRequestException(
        'Localization with given language already exists.',
      );
    }

    const locale = await this.localeService.create(
      createMenuItemLocaleDto,
      this.menuItemLocalizationRepository,
      entityManager
    );

    menuItem.locales.push(locale as MenuItemLocalization);
    if(entityManager){
      return await entityManager.save(menuItem);
    }
    return await this.menuItemRepository.save(menuItem);
  }


  @OnEvent(Events.LANGUAGE_CREATED)
  async batchAddLocalization(languageCreatedPayload: LanguageCreatedEvent){
    const menuItems: MenuItem[] = await this.menuItemRepository.find();
    
    try{
      return await this.dataSource.transaction(async(entityManager: EntityManager) =>{
        return await Promise.all(menuItems.map(async (menuItem: MenuItem) =>{
          let createMenuItemLocale: CreateMenuItemLocaleDto = new CreateMenuItemLocaleDto();

          const defaultValue: MenuItemLocalization = menuItem.locales.find((locale) => locale.language.code === LanguageEnum.EE);

          if(defaultValue){
            createMenuItemLocale = plainToInstance(CreateMenuItemLocaleDto, defaultValue, {excludeExtraneousValues: true});
          }
          
          createMenuItemLocale.languageCode = languageCreatedPayload.languageCode;

          await this.addLocalization(menuItem.id, createMenuItemLocale, entityManager);
        }))
      })
    }
    catch(error){
      console.error(error);
      throw new BadRequestException("Locales couldn't be created");
    }
  }

  async updateLocalization(
    menuItemId: string,
    languageQueryDto: LanguageQueryDto,
    updateMenuItemLocaleDto: UpdateMenuItemLocaleDto,
  ) {
    const menuItem: MenuItem = await this.findById(menuItemId);
    if (!isLanguagePresent(languageQueryDto.languageCode, menuItem.locales)) {
      throw new BadRequestException(
        "Localization with given language doesn't exist.",
      );
    }

    const locale: MenuItemLocalization =
      await this.menuItemLocalizationRepository.findOne({
        where: {menuItem: {id: menuItemId},  language: { code: languageQueryDto.languageCode } },
      });

    return await this.localeService.update<MenuItemLocalization>(
      locale,
      updateMenuItemLocaleDto,
      this.menuItemLocalizationRepository,
    );
  }
  async deleteLocalization(
    menuItemId: string,
    languageQueryDto: LanguageQueryDto,
  ) {
    const menuItem: MenuItem = await this.findById(menuItemId);
    if (!isLanguagePresent(languageQueryDto.languageCode, menuItem.locales)) {
      throw new BadRequestException(
        "Localization with given language doesn't exist.",
      );
    }
    const localization = await this.menuItemLocalizationRepository.findOne({where: {menuItem: {id: menuItemId}, language: {code: languageQueryDto.languageCode}}});
    await this.menuItemLocalizationRepository.delete(localization);
  }

  async delete(menuItemId: string) {
    try{
      const menuItem: MenuItem = await this.findById(menuItemId);
      await this.menuItemRepository.delete(menuItem);
    }
    catch(err){
      throw new BadRequestException("This entity can't be deleted due to relations.");
    }
  }
}

import { Injectable } from '@nestjs/common';
import { CreateLocaleDto } from '../dto/create-locale.dto';
import { DeepPartial, EntityManager, Repository } from 'typeorm';
import { Language } from '../../language/entities/language.entity';
import { LanguageService } from '../../language/service/language.service';
import { BaseLocaleEntity } from '../entities/locale.entity';

@Injectable()
export class LocaleService {
  constructor(private readonly languageService: LanguageService){}

  async create(createLocaleDto: CreateLocaleDto, repository: Repository<BaseLocaleEntity>, entityManager: EntityManager = null){
    const language: Language = await this.languageService.findByCode(createLocaleDto.languageCode);
    const localeObject = repository.create(createLocaleDto as DeepPartial<BaseLocaleEntity>);
    localeObject.language = language;
    if(entityManager){
      return await entityManager.save(localeObject);
    }
    return await repository.save(localeObject);
  }
  
  async update<T extends BaseLocaleEntity>(locale: BaseLocaleEntity, updateLocaleDto: any, repository: Repository<T>) {
    Object.assign(locale, updateLocaleDto);
    return await repository.save(locale as DeepPartial<T>);
  }
  
}

import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateLanguageDto } from '../dto/create-language.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Language } from '../entities/language.entity';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Events } from 'src/commons/constants/events.constant';
import { LanguageCreatedEvent } from 'src/commons/events/language-created.event';

@Injectable()
export class LanguageService {
  constructor(
    @InjectRepository(Language)
    private readonly languageRepository: Repository<Language>,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async findAll() {
    return await this.languageRepository.find();
  }

  async findById(id: string) {
    const language: Language = await this.languageRepository.findOne({
      where: { id: id },
    });

    if (!language) {
      throw new BadRequestException("Language with given id doesn't exist.");
    }
    return language;
  }

  async findByCode(code: string) {
    const language: Language = await this.languageRepository.findOneBy({
      code,
    });
    if (!language) {
      throw new BadRequestException("Language with given code doesn't exist.");
    }
    return language;
  }

  async create(createLanguageDto: CreateLanguageDto) {
    try {
      const language: Language = await this.languageRepository.save({
        name: createLanguageDto.name,
        code: createLanguageDto.code,
      });
      if (createLanguageDto.createAuto) {
        this.eventEmitter.emit(
          Events.LANGUAGE_CREATED,
          new LanguageCreatedEvent(language.code),
        );
      }

      return language;
    } catch (error) {
      throw new BadRequestException('Language with given code exists.');
    }
  }

  async remove(id: string) {
    const language: Language = await this.findById(id);
    await this.languageRepository.delete({
      id: language.id,
    });
  }
}

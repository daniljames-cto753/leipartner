import { InjectRepository } from "@nestjs/typeorm";
import { Seeder } from "nestjs-seeder";
import { Repository } from "typeorm";
import { Language } from "../language/entities/language.entity";

export class LanguageSeeder implements Seeder{
    constructor(@InjectRepository(Language) private readonly languageRepository: Repository<Language>){}

    async seed(){
        const languages: Partial<Language>[] = [
            {name: 'English', code: 'en'},
            {name: 'Estonian', code: 'ee'}
        ] 

        for(const language of languages){
            const { code } = language;
            if(!(await this.languageRepository.findOneBy({code}))){
                await this.languageRepository.save(language);
            }
        }
        return 'Languages are seeded.';
    }
    async drop(){
        return await this.languageRepository.delete({});
    }
}
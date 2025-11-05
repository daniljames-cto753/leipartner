import { TypeOrmModule } from "@nestjs/typeorm";
import { seeder } from "nestjs-seeder";
import { Role } from "./role/entity/role.entity";
import { RoleSeeder } from "./seeders/role.seeder";
import { config } from 'dotenv';
import { Language } from "./language/entities/language.entity";
import { LanguageSeeder } from "./seeders/language.seeder";
config();

seeder({
    imports:[
        TypeOrmModule.forRoot({
            type: 'postgres',
            host: process.env.DB_HOST || 'localhost',
            port: parseInt(process.env.DB_PORT, 10) || 5432,
            username: process.env.DB_USERNAME || 'your_username',
            password: process.env.DB_PASSWORD || 'your_password',
            database: process.env.DB_DATABASE || 'your_database_name',
            entities: ['dist/**/*.entity{.ts,.js}'],
            synchronize: true,
        }),
        TypeOrmModule.forFeature([Role, Language])
    ]
}).run([RoleSeeder, LanguageSeeder]);
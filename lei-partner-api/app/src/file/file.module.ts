import { Module } from '@nestjs/common';
import { FileService } from './file.service';
import { FileController } from './file.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EoaFile } from '../document/entities/eoa-file.entity';
import { CorroboratingFile } from '../document/entities/corroborating-file.entity';
import { LoaFile } from '../document/entities/loa-file.entity';
import { Image } from '../news/entities/image.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([EoaFile, LoaFile, CorroboratingFile, Image]),
  ],
  controllers: [FileController],
  providers: [FileService],
  exports: [FileService],
})
export class FileModule {}

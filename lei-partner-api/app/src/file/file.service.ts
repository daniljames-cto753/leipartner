import {
  BadRequestException,
  Injectable,
  StreamableFile,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CorroboratingFile } from '../document/entities/corroborating-file.entity';
import { EoaFile } from '../document/entities/eoa-file.entity';
import { LoaFile } from '../document/entities/loa-file.entity';
import {
  DataSource,
  Entity,
  EntityManager,
  ObjectLiteral,
  Repository,
} from 'typeorm';
import * as fs from 'fs';
import { Readable } from 'stream';
import { FilesRequestDto } from '../commons/dto/files-request.dto';
import { FileType } from '../commons/enums/file-type.enum';
import { EntityType } from '../commons/enums/entity-type.enum';
import { join } from 'path';
import {
  DataDto,
  UploadFilesDto,
} from './../document/dto/request/upload-files.dto';
import { ImageType } from '../commons/enums/image-type.enum';
import { Image } from '../news/entities/image.entity';

@Injectable()
export class FileService {
  constructor(
    @InjectRepository(EoaFile)
    private readonly eoaRepository: Repository<EoaFile>,
    @InjectRepository(LoaFile)
    private readonly loaRepository: Repository<LoaFile>,
    @InjectRepository(CorroboratingFile)
    private readonly corroboratingRepository: Repository<CorroboratingFile>,
    @InjectRepository(Image)
    private readonly imageRepository: Repository<Image>,
    private readonly dataSource: DataSource,
  ) {}

  async get(fileName: string) {
    const path = `storage/${EntityType.ASSETS}/${fileName}`;

    if (fs.existsSync(path)) {
      const file = fs.createReadStream(join(process.cwd(), path));
      return new StreamableFile(file);
    } else {
      throw new BadRequestException("File doesn't exist.");
    }
  }

  async findImage(id: string, slug: string) {
    const path = `storage/${EntityType.NEWS}/${id}/${slug}`;

    if (fs.existsSync(path)) {
      const file = fs.createReadStream(join(process.cwd(), path));
      return new StreamableFile(file);
    } else {
      throw new BadRequestException("File doesn't exist.");
    }
  }

  async uploadFile(
    file: Express.Multer.File,
    entityType: EntityType,
    fileType: FileType = null,
    entityId: string = null,
    foreignKey: object = null,
    fileRepository: Repository<ObjectLiteral> = null,
    dataDto: DataDto = null,
    imageType: ImageType = null,
  ) {
    let folderPath, filePath;
    let url;

    if (entityType === EntityType.ASSETS) {
      folderPath = `storage/${entityType}`;
      filePath = `${folderPath}/${file.originalname}`;
    } else if (entityType === EntityType.NEWS) {
      folderPath = `storage/${entityType}/${entityId}`;
      filePath = `${folderPath}/${file.originalname}`;
      url = `${process.env.BACK_URL}/file/${entityType}/${entityId}/${file.originalname}`;
    } else {
      folderPath = `storage/${entityType}/${entityId}/${fileType}`;
      filePath = `${folderPath}/${file.originalname}`;
      url = `${process.env.BACK_URL}/file/${entityType}/${entityId}/${fileType}/${file.originalname}`;
    }

    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }

    this.saveFile(file, filePath);

    if (entityType === EntityType.NEWS) {
      const fileEntity = fileRepository.create({
        url,
        slug: file.originalname,
        type: imageType,
        ...foreignKey,
      });
      return fileEntity;
    } else if (entityType !== EntityType.ASSETS) {
      const fileEntity = fileRepository.create({
        fileName: file.originalname,
        fileUrl: url,
        fileData: dataDto?.data,
        ...foreignKey,
      });
      return fileEntity;
    }
  }

  async uploadFiles(
    files: FilesRequestDto,
    entityType: EntityType = null,
    entityId: string = null,
    foreignKey: object = null,
    uploadFilesDto: UploadFilesDto = null,
  ) {
    if (entityType === EntityType.NEWS) {
      return await this.dataSource.transaction(async (entityManager) => {
        if (files.thumbnail.length > 0) {
          await Promise.all(
            files.thumbnail.map(async (file) => {
              const image = await this.uploadFile(
                file,
                entityType,
                null,
                entityId,
                foreignKey,
                this.imageRepository,
                null,
                ImageType.THUMBNAIL,
              );
              await entityManager.save(image);
            }),
          );
        }
        if (files.banner.length > 0) {
          await Promise.all(
            files.banner.map(async (file) => {
              const image = await this.uploadFile(
                file,
                entityType,
                null,
                entityId,
                foreignKey,
                this.imageRepository,
                null,
                ImageType.BANNER,
              );
              await entityManager.save(image);
            }),
          );
        }
        if (files.content.length > 0) {
          await Promise.all(
            files.content.map(async (file) => {
              const image = await this.uploadFile(
                file,
                entityType,
                null,
                entityId,
                foreignKey,
                this.imageRepository,
                null,
                ImageType.CONTENT,
              );
              await entityManager.save(image);
            }),
          );
        }
      });
    } else if (entityType === EntityType.ASSETS && files.asset.length > 0) {
      files.asset.map(async (asset) => {
        await this.uploadFile(asset, EntityType.ASSETS);
      });
    } else {
      return await this.dataSource.transaction(async (entityManager) => {
        if (files.loa.length > 0) {
          await Promise.all(
            files.loa.map(async (loaFile) => {
              const loa = await this.uploadFile(
                loaFile,
                entityType,
                FileType.LOA,
                entityId,
                foreignKey,
                this.loaRepository,
              );
              await entityManager.save(loa);
            }),
          );
        }
        if (files.eoa.length > 0) {
          await Promise.all(
            files.eoa.map(async (eoaFile) => {
              const data: DataDto = uploadFilesDto.eoaData?.find(
                (data: DataDto) => data.name === eoaFile.originalname,
              );
              const eoa = await this.uploadFile(
                eoaFile,
                entityType,
                FileType.EOA,
                entityId,
                foreignKey,
                this.eoaRepository,
                data,
              );
              await entityManager.save(eoa);
            }),
          );
        }
        if (files.corroborating.length > 0) {
          await Promise.all(
            files.corroborating.map(async (corroboratingFile) => {
              const data: DataDto = uploadFilesDto.corroboratingData?.find(
                (data: DataDto) => data.name === corroboratingFile.originalname,
              );
              const corroborating = await this.uploadFile(
                corroboratingFile,
                entityType,
                FileType.CORROBORATING,
                entityId,
                foreignKey,
                this.corroboratingRepository,
                data,
              );
              await entityManager.save(corroborating);
            }),
          );
        }
      });
    }
  }

  async saveFile(file: Express.Multer.File, path: string) {
    return new Promise<void>((resolve, reject) => {
      const writableStream = fs.createWriteStream(path);
      const readableStream = new Readable();
      readableStream.push(file.buffer);
      readableStream.push(null);

      readableStream.pipe(writableStream);

      writableStream.on('finish', () => {
        resolve();
      });

      writableStream.on('error', (error) => {
        reject(error);
      });
    });
  }

  async removeFile(path: string) {
    return new Promise<void>((resolve, reject) => {
      const readableStream = fs.createReadStream(path);
      readableStream.on('end', () => {
        try {
          fs.unlinkSync(path);
          resolve();
        } catch (error) {
          console.log(error);
          reject();
        }
      });
      readableStream.on('error', () => {
        reject();
      });
    });
  }
}

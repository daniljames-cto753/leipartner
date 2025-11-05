import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { Customer } from 'src/customer/entities/customer.entity';
import { OrderService } from 'src/order/service/order.service';
import { DataSource, EntityManager, Repository } from 'typeorm';
import { FilesRequestDto } from '../../commons/dto/files-request.dto';
import { EntityType } from '../../commons/enums/entity-type.enum';
import { BetweenDates } from '../../commons/utils/query.util';
import { UploadFilesDto } from '../../document/dto/request/upload-files.dto';
import { FileService } from '../../file/file.service';
import { PaymentService } from '../../payment/service/payment.service';
import { CreateLeiDto } from '../dto/request/create-lei.dto';
import { FilterLeiDto } from '../dto/request/filter-lei.dto';
import { UpdateLeiDto } from '../dto/request/update-lei.dto';
import { Lei } from '../entities/lei.entity';
import { TransferLeiDto } from 'src/rapidLei/dto/transfer-lei.dto';
import { OrderTypeEnum } from 'src/commons/enums/order-type.enum';
import { RenewLeiDto } from 'src/rapidLei/dto/renew-lei.dto';
import { AxiosError } from 'axios';
import { MailService } from 'src/mail/mail.service';
import { InvoiceService } from 'src/invoice/service/invoice.service';
import { RapidLeiService } from 'src/rapidLei/service/rapid-lei.service';
import { PaymentEnum } from 'src/payment/enums/payment.enum';
import { base64ToMulterFile } from 'src/commons/utils/base64ToMulterFile';
import { Order } from 'src/order/entity/order.entity';

@Injectable()
export class LeiService {
  constructor(
    @InjectRepository(Lei) private readonly leiRepository: Repository<Lei>,
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    private readonly fileService: FileService,
    private readonly orderService: OrderService,
    private readonly rapidLeiService: RapidLeiService,
    private readonly paymentService: PaymentService,
    private readonly invoiceService: InvoiceService,
    private readonly mailService: MailService,
    @InjectDataSource() private readonly dataSource: DataSource,
  ) {}

  async createOrder(leiData: Partial<CreateLeiDto>, orderType: OrderTypeEnum) {
    let customer: Customer = await this.customerRepository.findOne({
      where: { email: leiData.email },
    });
    if (!customer) {
      customer = this.customerRepository.create({
        email: leiData.email,
        phone: leiData.phone,
      });
    }
    if (!customer.phone) {
      customer.phone = leiData?.phone;
    }

    const addressLine1 = leiData?.billingAddress?.addressLine1 || '';
    const postalCode = leiData?.billingAddress?.postalCode || '';
    const region = leiData?.billingAddress?.region || '';

    const addressParts = [addressLine1, postalCode, region].filter(
      (part) => part.trim() !== '',
    );

    const companyAddress = addressParts.join(', ');

    let lei: Lei = this.leiRepository.create({
      ...leiData,
      companyAddress,
    });

    try {
      const paymentOrder = await this.dataSource.transaction(
        async (entityManager: EntityManager) => {
          customer = await this.customerRepository.save(customer);
          lei.customer = customer;

          // lei = await entityManager.save(lei);
          lei = await this.leiRepository.save(lei);

          let order = await this.orderService.createNewOrder(
            {
              lei,
              customer,
              item: leiData.itemId,
              orderType,
              leiNumber: leiData.leiNumber,
              autoRenew: leiData.autoRenew,
              vat: leiData.vat,
              referralCode: (leiData as any).referralCode,
            },
            entityManager,
            leiData.locale,
          );

          const invoice = order.item
            ? await this.invoiceService.createInvoice(order, leiData.fastTrack)
            : null;

          order.invoice = invoice;

          if (orderType === OrderTypeEnum.TRANSFER) {
            let transferData;
            transferData = new TransferLeiDto(order.lei);
            transferData.email = order.customer.email;
            transferData.phone = order.customer.phone;
            transferData.leiNumber = order.leiNumber;
            // @ts-ignore
            transferData.loaFile = leiData?.loaFile;
            transferData.referralCode = (leiData as any).referralCode;
            const rapidLeiOrder = await this.rapidLeiService.transferLeiCode(
              transferData,
            );

            await this.fileService.uploadFiles(
              {
                loa: [
                  base64ToMulterFile(
                    // @ts-ignore
                    leiData?.loaFile.fileData,
                    // @ts-ignore
                    leiData?.loaFile.fileName,
                  ),
                ],
                eoa: [],
                corroborating: [],
                asset: [],
                content: [],
                thumbnail: [],
                banner: [],
              },
              EntityType.LEI,
              lei.id,
              {
                leiId: lei.id,
              },
            );

            order.trackingId = rapidLeiOrder.orderTrackingCode;
            order.paymentStatus = PaymentEnum.PENDING;

            await this.mailService.sendOrderStatus(
              order.customer.email,
              order.lei,
              rapidLeiOrder?.orderStatus !== 'failure',
              order.locale,
            );

            await entityManager.save(order);

            return { status: 'success' };
          }

          order = await entityManager.save(order);

          if (leiData.payment.method !== 'invoice') {
            const payment = await this.paymentService.createOrder({
              merchantReference: order.id,
              currency: leiData.payment.currency,
              grandTotal: order.invoice.grandTotal,
              locale: leiData.locale ?? 'et',
              billingAddress: leiData.billingAddress,
              shippingAddress: leiData.shippingAddress,
              lineItems: [
                { name: 'LEI', quantity: 1, finalPrice: order.item.totalPrice },
              ],
              payment: leiData.payment,
            });
            return { paymentUrl: payment.paymentUrl };
          } else {
            this.mailService.sendInvoice(leiData.email, order, false);

            return { status: 'success' };
          }
        },
      );

      return paymentOrder;
    } catch (e) {
      console.error(e);
      if (e instanceof AxiosError) {
        throw new InternalServerErrorException(e.response.data.message);
      }
      throw new InternalServerErrorException(e.message);
    }
  }

  async create(createLeiDto: CreateLeiDto) {
    return await this.createOrder(createLeiDto, OrderTypeEnum.CREATE);
  }

  async transfer(transferLeiDto: TransferLeiDto) {
    return await this.createOrder(transferLeiDto, OrderTypeEnum.TRANSFER);
  }

  async renew(renewLeiCode: RenewLeiDto) {
    return await this.createOrder(renewLeiCode, OrderTypeEnum.RENEW);
  }

  async checkLei(id: string, filterLeiDto: FilterLeiDto) {
    const leis = await this.findAll(filterLeiDto);
    return leis.some((lei) => lei.companyNumber === id);
  }

  async uploadAgreement(
    file: Express.Multer.File,
    lei: string,
    type: 'internal' | 'external',
    to: string,
  ) {
    return await this.mailService.sendAgreement(file, lei, type, to);
  }

  async uploadFiles(
    id: string,
    files: FilesRequestDto,
    uploadFilesDto: UploadFilesDto,
  ) {
    const lei = await this.findOne(id);
    await this.fileService.uploadFiles(
      files,
      EntityType.LEI,
      id,
      { leiId: id },
      uploadFilesDto,
    );
  }

  async findAll(filterLeiDto: FilterLeiDto) {
    return await this.leiRepository.find({
      where: {
        createdAt: BetweenDates(filterLeiDto.startDate, filterLeiDto.endDate),
      },
      relations: ['order'],
    });
  }

  async findOne(id: string) {
    const lei: Lei = await this.leiRepository.findOneBy({ id });
    if (!lei) {
      throw new BadRequestException("Lei with given id doesn't exist.");
    }
    return lei;
  }

  async update(id: string, updateLeiDto: UpdateLeiDto) {
    const lei: Lei = await this.findOne(id);
    Object.assign(lei, updateLeiDto);
    return await this.leiRepository.save(lei);
  }

  async delete(id: string) {
    try {
      const lei: Lei = await this.findOne(id);

      await this.leiRepository.delete({ id: lei.id });
    } catch {
      throw new BadRequestException(
        "This entity can't be deleted due to relations.",
      );
    }
  }
}

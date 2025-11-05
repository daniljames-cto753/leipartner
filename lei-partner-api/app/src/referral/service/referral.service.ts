import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, FindOptionsWhere } from 'typeorm';
import { Referral } from '../entity/referral.entity';
import { ReferralUsage, ReferralUsageType } from '../entity/referral-usage.entity';
import { CreateReferralDto } from '../dto/create-referral.dto';
import { UpdateReferralDto } from '../dto/update-referral.dto';
import { FilterReferralDto } from '../dto/filter-referral.dto';
import { ReferralCodeUtil } from '../utils/referral-code.util';

@Injectable()
export class ReferralService {
  constructor(
    @InjectRepository(Referral)
    private readonly referralRepository: Repository<Referral>,
    @InjectRepository(ReferralUsage)
    private readonly referralUsageRepository: Repository<ReferralUsage>,
  ) {}

  private async generateUniqueCode(length: number = 8): Promise<string> {
    return await ReferralCodeUtil.generateUnique(
      () => ReferralCodeUtil.generateAlphanumeric(length),
      async (code: string) => {
        const existing = await this.referralRepository.findOne({ where: { code } });
        return !!existing;
      }
    );
  }

  async create(createReferralDto: CreateReferralDto): Promise<Referral> {
    let code = createReferralDto.code;

    if (!code) {
      code = await this.generateUniqueCode();
    } else {
      // Check if custom code already exists
      const existing = await this.referralRepository.findOne({ where: { code } });
      if (existing) {
        throw new ConflictException(`Referral code '${code}' already exists`);
      }
    }

    const referral = this.referralRepository.create({
      ...createReferralDto,
      code,
    });

    return await this.referralRepository.save(referral);
  }

  async findAll(filterDto: FilterReferralDto = {}): Promise<{ data: Referral[]; total: number; page: number; limit: number }> {
    const {
      search,
      isActive,
      createdBy,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 10,
    } = filterDto;

    const whereConditions: FindOptionsWhere<Referral> = {};

    if (search) {
      whereConditions.code = Like(`%${search}%`);
    }

    if (isActive !== undefined) {
      whereConditions.isActive = isActive;
    }

    if (createdBy) {
      whereConditions.createdBy = createdBy;
    }

    const [data, total] = await this.referralRepository.findAndCount({
      where: search ? [
        { ...whereConditions },
        { name: Like(`%${search}%`) }
      ] : whereConditions,
      order: { [sortBy]: sortOrder.toUpperCase() },
      skip: (page - 1) * limit,
      take: limit,
    });

    return {
      data,
      total,
      page,
      limit,
    };
  }

  async findOne(id: string): Promise<Referral> {
    const referral = await this.referralRepository.findOne({ where: { id } });
    if (!referral) {
      throw new NotFoundException(`Referral with ID ${id} not found`);
    }
    return referral;
  }

  async findByCode(code: string): Promise<Referral> {
    const referral = await this.referralRepository.findOne({ where: { code } });
    if (!referral) {
      throw new NotFoundException(`Referral code '${code}' not found`);
    }
    return referral;
  }

  async update(id: string, updateReferralDto: UpdateReferralDto): Promise<Referral> {
    const referral = await this.findOne(id);
    
    Object.assign(referral, updateReferralDto);
    
    return await this.referralRepository.save(referral);
  }

  async remove(id: string): Promise<void> {
    const referral = await this.findOne(id);
    await this.referralRepository.remove(referral);
  }

  async toggleActive(id: string): Promise<Referral> {
    const referral = await this.findOne(id);
    referral.isActive = !referral.isActive;
    return await this.referralRepository.save(referral);
  }

  async trackUsage(
    referralCode: string,
    usageType: ReferralUsageType,
    leiNumber: string,
    companyName: string,
    userEmail: string,
    requestData?: Record<string, any>,
    ipAddress?: string,
    userAgent?: string,
    orderId?: string,
  ): Promise<ReferralUsage> {
    const referral = await this.findByCode(referralCode);
    
    if (!referral.isActive) {
      throw new Error('Referral code is not active');
    }

    // Create usage record
    const usage = this.referralUsageRepository.create({
      referralId: referral.id,
      usageType,
      leiNumber,
      companyName,
      userEmail,
      requestData,
      ipAddress,
      userAgent,
      orderId,
    });

    // Increment usage count
    referral.usageCount += 1;
    await this.referralRepository.save(referral);

    return await this.referralUsageRepository.save(usage);
  }

  async getUsageStats(id: string): Promise<{
    totalUsages: number;
    usageByType: Record<ReferralUsageType, number>;
    recentUsages: ReferralUsage[];
  }> {
    const referral = await this.findOne(id);
    
    const usages = await this.referralUsageRepository.find({
      where: { referralId: id },
      order: { createdAt: 'DESC' },
      take: 10,
    });

    const usageByType = usages.reduce((acc, usage) => {
      acc[usage.usageType] = (acc[usage.usageType] || 0) + 1;
      return acc;
    }, {} as Record<ReferralUsageType, number>);

    return {
      totalUsages: referral.usageCount,
      usageByType,
      recentUsages: usages,
    };
  }

  async getTopReferrals(limit: number = 10): Promise<Referral[]> {
    return await this.referralRepository.find({
      where: { isActive: true },
      order: { usageCount: 'DESC' },
      take: limit,
    });
  }

  /**
   * Link an existing order to a referral code
   * This method allows connecting existing orders to referral codes without affecting the order creation process
   */
  async linkOrderToReferral(orderId: string, referralCode: string): Promise<ReferralUsage> {
    const referral = await this.findByCode(referralCode);
    
    if (!referral.isActive) {
      throw new Error('Referral code is not active');
    }

    // Check if this order is already linked to this referral
    const existingUsage = await this.referralUsageRepository.findOne({
      where: { orderId, referralId: referral.id }
    });

    if (existingUsage) {
      throw new Error('Order is already linked to this referral code');
    }

    // Create usage record for the existing order
    const usage = this.referralUsageRepository.create({
      referralId: referral.id,
      usageType: ReferralUsageType.CREATE, // Default to CREATE, can be updated later
      leiNumber: '', // Will be populated from order data
      companyName: '', // Will be populated from order data
      userEmail: '', // Will be populated from order data
      orderId,
    });

    // Increment usage count
    referral.usageCount += 1;
    await this.referralRepository.save(referral);

    return await this.referralUsageRepository.save(usage);
  }

  /**
   * Get all orders associated with a referral code
   */
  async getOrdersByReferral(referralId: string): Promise<ReferralUsage[]> {
    return await this.referralUsageRepository.find({
      where: { referralId },
      relations: ['order'],
      order: { createdAt: 'DESC' },
    });
  }

  /**
   * Get referral usage by order ID
   */
  async getReferralByOrder(orderId: string): Promise<ReferralUsage | null> {
    return await this.referralUsageRepository.findOne({
      where: { orderId },
      relations: ['referral'],
    });
  }

  /**
   * Update referral usage with order details
   */
  async updateUsageWithOrderDetails(
    usageId: string,
    leiNumber: string,
    companyName: string,
    userEmail: string,
    usageType: ReferralUsageType,
  ): Promise<ReferralUsage> {
    const usage = await this.referralUsageRepository.findOne({ where: { id: usageId } });
    if (!usage) {
      throw new NotFoundException('Referral usage not found');
    }

    usage.leiNumber = leiNumber;
    usage.companyName = companyName;
    usage.userEmail = userEmail;
    usage.usageType = usageType;

    return await this.referralUsageRepository.save(usage);
  }
} 
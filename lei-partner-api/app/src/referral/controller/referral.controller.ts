import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { ReferralService } from '../service/referral.service';
import { CreateReferralDto } from '../dto/create-referral.dto';
import { UpdateReferralDto } from '../dto/update-referral.dto';
import { FilterReferralDto } from '../dto/filter-referral.dto';
import { ReferralResponseDto } from '../dto/referral-response.dto';
import { LinkOrderDto } from '../dto/link-order.dto';
import { UpdateUsageDto } from '../dto/update-usage.dto';

@ApiTags('referrals')
@Controller('referrals')
export class ReferralController {
  constructor(private readonly referralService: ReferralService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new referral code' })
  @ApiResponse({ status: 201, description: 'Referral code created successfully', type: ReferralResponseDto })
  @ApiResponse({ status: 409, description: 'Referral code already exists' })
  async create(@Body() createReferralDto: CreateReferralDto) {
    return await this.referralService.create(createReferralDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all referral codes with filtering and pagination' })
  @ApiResponse({ status: 200, description: 'List of referral codes' })
  @ApiQuery({ name: 'search', required: false, description: 'Search by code or name' })
  @ApiQuery({ name: 'isActive', required: false, description: 'Filter by active status' })
  @ApiQuery({ name: 'createdBy', required: false, description: 'Filter by creator' })
  @ApiQuery({ name: 'sortBy', required: false, description: 'Sort by field' })
  @ApiQuery({ name: 'sortOrder', required: false, description: 'Sort order' })
  @ApiQuery({ name: 'page', required: false, description: 'Page number' })
  @ApiQuery({ name: 'limit', required: false, description: 'Items per page' })
  async findAll(@Query() filterDto: FilterReferralDto) {
    return await this.referralService.findAll(filterDto);
  }

  @Get('top')
  @ApiOperation({ summary: 'Get top referral codes by usage count' })
  @ApiResponse({ status: 200, description: 'Top referral codes' })
  @ApiQuery({ name: 'limit', required: false, description: 'Number of top referrals to return', type: Number })
  async getTopReferrals(@Query('limit') limit?: number) {
    return await this.referralService.getTopReferrals(limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a referral code by ID' })
  @ApiResponse({ status: 200, description: 'Referral code found', type: ReferralResponseDto })
  @ApiResponse({ status: 404, description: 'Referral code not found' })
  async findOne(@Param('id') id: string) {
    return await this.referralService.findOne(id);
  }

  @Get('code/:code')
  @ApiOperation({ summary: 'Get a referral code by code' })
  @ApiResponse({ status: 200, description: 'Referral code found', type: ReferralResponseDto })
  @ApiResponse({ status: 404, description: 'Referral code not found' })
  async findByCode(@Param('code') code: string) {
    return await this.referralService.findByCode(code);
  }

  @Get(':id/stats')
  @ApiOperation({ summary: 'Get usage statistics for a referral code' })
  @ApiResponse({ status: 200, description: 'Usage statistics' })
  @ApiResponse({ status: 404, description: 'Referral code not found' })
  async getUsageStats(@Param('id') id: string) {
    return await this.referralService.getUsageStats(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a referral code' })
  @ApiResponse({ status: 200, description: 'Referral code updated successfully', type: ReferralResponseDto })
  @ApiResponse({ status: 404, description: 'Referral code not found' })
  async update(@Param('id') id: string, @Body() updateReferralDto: UpdateReferralDto) {
    return await this.referralService.update(id, updateReferralDto);
  }

  @Patch(':id/toggle')
  @ApiOperation({ summary: 'Toggle active status of a referral code' })
  @ApiResponse({ status: 200, description: 'Status toggled successfully', type: ReferralResponseDto })
  @ApiResponse({ status: 404, description: 'Referral code not found' })
  async toggleActive(@Param('id') id: string) {
    return await this.referralService.toggleActive(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a referral code' })
  @ApiResponse({ status: 204, description: 'Referral code deleted successfully' })
  @ApiResponse({ status: 404, description: 'Referral code not found' })
  async remove(@Param('id') id: string) {
    await this.referralService.remove(id);
  }

  @Post('link-order')
  @ApiOperation({ summary: 'Link an existing order to a referral code' })
  @ApiResponse({ status: 201, description: 'Order linked to referral successfully' })
  @ApiResponse({ status: 404, description: 'Referral code not found' })
  @ApiResponse({ status: 409, description: 'Order already linked to this referral' })
  async linkOrderToReferral(@Body() linkOrderDto: LinkOrderDto) {
    return await this.referralService.linkOrderToReferral(linkOrderDto.orderId, linkOrderDto.referralCode);
  }

  @Get(':id/orders')
  @ApiOperation({ summary: 'Get all orders associated with a referral code' })
  @ApiResponse({ status: 200, description: 'List of orders associated with referral' })
  @ApiResponse({ status: 404, description: 'Referral code not found' })
  async getOrdersByReferral(@Param('id') id: string) {
    return await this.referralService.getOrdersByReferral(id);
  }

  @Get('order/:orderId')
  @ApiOperation({ summary: 'Get referral usage by order ID' })
  @ApiResponse({ status: 200, description: 'Referral usage found' })
  @ApiResponse({ status: 404, description: 'No referral usage found for this order' })
  async getReferralByOrder(@Param('orderId') orderId: string) {
    return await this.referralService.getReferralByOrder(orderId);
  }

  @Patch('usage/:usageId')
  @ApiOperation({ summary: 'Update referral usage with order details' })
  @ApiResponse({ status: 200, description: 'Usage updated successfully' })
  @ApiResponse({ status: 404, description: 'Referral usage not found' })
  async updateUsageWithOrderDetails(
    @Param('usageId') usageId: string,
    @Body() updateUsageDto: UpdateUsageDto
  ) {
    return await this.referralService.updateUsageWithOrderDetails(
      usageId,
      updateUsageDto.leiNumber,
      updateUsageDto.companyName,
      updateUsageDto.userEmail,
      updateUsageDto.usageType,
    );
  }
} 
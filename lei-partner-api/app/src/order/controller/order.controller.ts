import { BadRequestException, Controller, Get, Param } from '@nestjs/common';
import { OrderService } from '../service/order.service';
import { NewOrderDto } from '../dto/new-order-dto';

@Controller({ path: 'orders' })
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  async createNewOrder(newOrder: NewOrderDto) {
    return await this.orderService.createNewOrder(newOrder);
  }

  @Get('/')
  async getOrders() {
    return await this.orderService.getOrdersWithCustomer();
  }

  @Get('/:id')
  async getOrder(@Param('id') id: string) {
    try {
      const data = await this.orderService.getOrder(id);
      console.log(data, id);

      return data;
    } catch (error) {
      return new BadRequestException('Something went wrong');
    }
  }
}

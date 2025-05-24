import {Injectable, NotFoundException} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {Order} from '../entities/order.entity'
import {CreateOrderInput} from '../dto/create-order.input'
import {UpdateOrderInput} from '../dto/update-order.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {OrderInput} from '../dto/order.input'
import {Mapper} from '@/common/mapper'
import {GenericService} from '@/common/services'

@Injectable()
export class OrderService extends GenericService<Order, OrderInput> {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>
  ) {
    super(Order, OrderInput) // ✅ MUST call super()
  }

  protected getRepository(): Repository<Order> {
    return this.orderRepository
  }

  async createOrder(order: CreateOrderInput): Promise<OrderInput> {
    try {
      const newOrder: Order = this.getRepository().create(order)
      const result: Order = await this.getRepository().save(newOrder)

      const orderDto: OrderInput = Mapper.create().entityToDto(result, OrderInput)

      return orderDto
    } catch (error) {
      return error
    }
  }

  // async delete(id: number): Promise<UpdateResultDto> {
  //   try {
  //     // const result = await this.getRepository().query('CALL restore_inventory_product(?)', [id])
  //     const result: UpdateResult = await this.getRepository().softDelete({id_order: id})

  //     if (result.affected === 0) {
  //       throw new NotFoundException('subcategory does not exist or could not be deleted')
  //     }
  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  async update(id: number, order: UpdateOrderInput): Promise<UpdateResultDto> {
    try {
      const newOrder: Order = this.getRepository().create(order)
      const result: UpdateResult = await this.getRepository().update({id_order: id}, newOrder)
      if (result.affected === 0) {
        throw new NotFoundException('subcategory does not exist or could not be modify')
      }
      return result
    } catch (error) {
      return error
    }
  }

  // async findOne(id: number): Promise<OrderInput> {
  //   try {
  //     const result: Order = await this.getRepository().findOne({
  //       where: {id_order: id},
  //     })

  //     const orderDto: OrderInput = Mapper.create().entityToDto(result, OrderInput)

  //     return orderDto
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async findAll(): Promise<OrderInput[]> {
  //   try {
  //     const result: Order[] = await this.getRepository().find({})
  //     const orderDto: OrderInput[] = Mapper.create().convertToListDto(result, OrderInput)

  //     return orderDto
  //   } catch (error) {
  //     return error
  //   }
  // }
}

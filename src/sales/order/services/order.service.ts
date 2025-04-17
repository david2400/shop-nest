import {Injectable, NotFoundException} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {Order} from '../entities/order.entity'
import {CreateOrderInput} from '../dto/create-order.input'
import {UpdateOrderInput} from '../dto/update-order.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>
  ) {}

  async createOrder(order: CreateOrderInput): Promise<any> {
    try {
      const newOrder = this.orderRepository.create(order)
      const result = await this.orderRepository.save(newOrder)

      return result
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      // const result = await this.orderRepository.query('CALL restore_inventory_product(?)', [id])
      const result: UpdateResult = await this.orderRepository.softDelete({id_order: id})

      if (result.affected === 0) {
        throw new NotFoundException('subcategory does not exist or could not be deleted')
      }
      return result
    } catch (error) {
      return error
    }
  }

  async update(id: number, order: UpdateOrderInput): Promise<UpdateResultDto> {
    try {
      const newOrder: Order = this.orderRepository.create(order)
      const result: UpdateResult = await this.orderRepository.update({id_order: id}, newOrder)
      if (result.affected === 0) {
        throw new NotFoundException('subcategory does not exist or could not be modify')
      }
      return result
    } catch (error) {
      return error
    }
  }

  async findOne(id: number): Promise<any> {
    try {
      const order = await this.orderRepository.findOne({
        where: {id_order: id},
      })
      return order
    } catch (error) {
      return error
    }
  }

  async findAll(): Promise<UpdateOrderInput[]> {
    try {
      const result = await this.orderRepository.find({})
      return result
    } catch (error) {
      return error
    }
  }
}

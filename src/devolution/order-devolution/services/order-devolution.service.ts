import {HttpException, HttpStatus, Injectable} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {CreateOrderDevolutionInput} from '../dto/create-order-devolution.input'
import {UpdateOrderDevolutionInput} from '../dto/update-order-devolution.input'
import {OrderDevolution} from '../entities/order-devolution.entity'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Injectable()
export class OrderDevolutionService {
  constructor(
    @InjectRepository(OrderDevolution)
    private readonly devolutionRepository: Repository<OrderDevolution>
  ) {}

  async createOrderDevolution(devolution: CreateOrderDevolutionInput): Promise<OrderDevolution> {
    try {
      // const result = await this.findOneByName(devolution)

      // if (result.length != 0) {
      //   throw new BadRequestException('order devolution already registered')
      // }
      const newOrderDevolution: OrderDevolution = this.devolutionRepository.create(devolution)

      const results: OrderDevolution = await this.devolutionRepository.save(newOrderDevolution)

      return results
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      const result: UpdateResult = await this.devolutionRepository.softDelete({
        id_order_devolution: id,
      })

      if (result.affected === 0) {
        throw new HttpException(
          'order devolution does not exist or could not be deleted!',
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  async restore(id: number): Promise<OrderDevolution> {
    try {
      const result = await this.devolutionRepository.recover({id_order_devolution: id})
      if (result.delete_at === undefined) {
        throw new HttpException(
          {message: 'order devolution does not exist or could not be restored!'},
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  async update(id: number, devolution: UpdateOrderDevolutionInput): Promise<UpdateResultDto> {
    try {
      const newOrderDevolution: OrderDevolution = await this.devolutionRepository.findOneById(id)
      if (!newOrderDevolution) {
        throw new HttpException(
          {message: 'The devolution does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.devolutionRepository.merge(newOrderDevolution, devolution)

      const result: UpdateResult = await this.devolutionRepository.update(id, newOrderDevolution)
      // if (result.affected === 0) {
      //   throw new NotFoundException('devolution does not exist or could not be modify')
      // }
      return result
    } catch (error) {
      return error
    }
  }

  async findOne(id: number): Promise<OrderDevolution> {
    const result = await this.devolutionRepository.findOne({
      where: {id_order_devolution: id},
    })
    return result
  }

  async findAll(): Promise<OrderDevolution[]> {
    const result = await this.devolutionRepository.find({})
    return result
  }
}

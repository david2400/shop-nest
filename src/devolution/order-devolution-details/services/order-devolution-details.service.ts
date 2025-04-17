import {HttpException, HttpStatus, Injectable} from '@nestjs/common'
import {Repository, UpdateResult} from 'typeorm'
import {InjectRepository} from '@nestjs/typeorm'
import {CreateOrderDevolutionDetailInput} from '../dto/create-order-devolution-detail.input'
import {UpdateOrderDevolutionDetailInput} from '../dto/update-order-devolution-detail.input'
import {OrderDevolutionDetail} from '../entities/order-devolution-detail.entity'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Injectable()
export class OrderDevolutionDetailsService {
  constructor(
    @InjectRepository(OrderDevolutionDetail)
    private readonly devolutionRepository: Repository<OrderDevolutionDetail>
  ) {}

  // async createOrderDevolution(devolution: CreateOrderDevolutionInput): Promise<InsertResult> {
  //   try {
  //     console.log(devolution)
  //     const newOrderDevolution: OrderDevolutionDetail = this.devolutionRepository.create(devolution)

  //     console.log(newOrderDevolution)
  //     const result: InsertResult = await this.devolutionRepository.upsert(newOrderDevolution, {
  //       conflictPaths: {
  //         name: true,
  //       },
  //     })
  //     console.log(result)
  //     if (result.raw.affectedRows === 0) {
  //       throw new ConflictException('OrderDevolutionDetail with the same name already exists')
  //     }

  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  async createOrderDevolution(
    devolution: CreateOrderDevolutionDetailInput
  ): Promise<OrderDevolutionDetail> {
    try {
      // const result = await this.findOneByName(devolution)

      // if (result.length != 0) {
      //   throw new BadRequestException('OrderDevolutionDetail already registered')
      // }
      const newOrderDevolution: OrderDevolutionDetail = this.devolutionRepository.create(devolution)

      const results: OrderDevolutionDetail =
        await this.devolutionRepository.save(newOrderDevolution)

      return results
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      const result: UpdateResult = await this.devolutionRepository.softDelete({
        id_order_devolution_detail: id,
      })

      if (result.affected === 0) {
        throw new HttpException(
          'OrderDevolutionDetail does not exist or could not be deleted!',
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  async restore(id: number): Promise<OrderDevolutionDetail> {
    try {
      const result = await this.devolutionRepository.recover({id_order_devolution_detail: id})
      if (result.delete_at === undefined) {
        throw new HttpException(
          {message: 'OrderDevolutionDetail does not exist or could not be restored!'},
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  async update(id: number, devolution: UpdateOrderDevolutionDetailInput): Promise<UpdateResultDto> {
    try {
      const newOrderDevolution: OrderDevolutionDetail =
        await this.devolutionRepository.findOneById(id)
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

  async findOne(id: number): Promise<OrderDevolutionDetail> {
    const result = await this.devolutionRepository.findOne({
      where: {id_order_devolution_detail: id},
    })
    return result
  }

  async findAll(): Promise<OrderDevolutionDetail[]> {
    const result = await this.devolutionRepository.find({})
    return result
  }
}

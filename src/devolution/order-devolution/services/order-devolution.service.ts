import {HttpException, HttpStatus, Injectable} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {CreateOrderDevolutionInput} from '../dto/create-order-devolution.input'
import {UpdateOrderDevolutionInput} from '../dto/update-order-devolution.input'
import {OrderDevolution} from '../entities/order-devolution.entity'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {OrderDevolutionInput} from '../dto/order-devolution.input'
import {Mapper} from '@/common/mapper'
import {GenericService} from '@/common/services'

@Injectable()
export class OrderDevolutionService extends GenericService<OrderDevolution, OrderDevolutionInput> {
  constructor(
    @InjectRepository(OrderDevolution)
    private readonly devolutionRepository: Repository<OrderDevolution>
  ) {
    super(OrderDevolution, OrderDevolutionInput)
  }

  protected getRepository(): Repository<OrderDevolution> {
    return this.devolutionRepository
  }

  async createOrderDevolution(
    devolution: CreateOrderDevolutionInput
  ): Promise<OrderDevolutionInput> {
    try {
      const newOrderDevolution: OrderDevolution = this.getRepository().create(devolution)

      const results: OrderDevolution = await this.getRepository().save(newOrderDevolution)

      const orderDevolutionDto: OrderDevolutionInput = Mapper.create().entityToDto(
        results,
        OrderDevolutionInput
      )

      return orderDevolutionDto
    } catch (error) {
      return error
    }
  }

  // async delete(id: number): Promise<UpdateResultDto> {
  //   try {
  //     const result: UpdateResult = await this.getRepository().softDelete({
  //       id_order_devolution: id,
  //     })

  //     if (result.affected === 0) {
  //       throw new HttpException(
  //         'order devolution does not exist or could not be deleted!',
  //         HttpStatus.NOT_FOUND
  //       )
  //     }
  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async restore(id: number): Promise<OrderDevolutionInput> {
  //   try {
  //     const results: OrderDevolution = await this.getRepository().recover({
  //       id_order_devolution: id,
  //     })
  //     if (results.delete_at === undefined) {
  //       throw new HttpException(
  //         {message: 'order devolution does not exist or could not be restored!'},
  //         HttpStatus.NOT_FOUND
  //       )
  //     }
  //     const orderDevolutionDto: OrderDevolutionInput = Mapper.create().entityToDto(
  //       results,
  //       OrderDevolutionInput
  //     )

  //     return orderDevolutionDto
  //   } catch (error) {
  //     return error
  //   }
  // }

  async update(id: number, devolution: UpdateOrderDevolutionInput): Promise<UpdateResultDto> {
    try {
      const newOrderDevolution: OrderDevolution = await this.getRepository().findOneById(id)
      if (!newOrderDevolution) {
        throw new HttpException(
          {message: 'The devolution does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.getRepository().merge(newOrderDevolution, devolution)

      const result: UpdateResult = await this.getRepository().update(id, newOrderDevolution)
      // if (result.affected === 0) {
      //   throw new NotFoundException('devolution does not exist or could not be modify')
      // }
      return result
    } catch (error) {
      return error
    }
  }

  // async findOne(id: number): Promise<OrderDevolutionInput> {
  //   const results: OrderDevolution = await this.getRepository().findOne({
  //     where: {id_order_devolution: id},
  //   })

  //   const orderDevolutionDto: OrderDevolutionInput = Mapper.create().entityToDto(
  //     results,
  //     OrderDevolutionInput
  //   )

  //   return orderDevolutionDto
  // }

  // async findAll(): Promise<OrderDevolutionInput[]> {
  //   const results: OrderDevolution[] = await this.getRepository().find({})

  //   const orderDevolutionDto: OrderDevolutionInput[] = Mapper.create().convertToListDto(
  //     results,
  //     OrderDevolutionInput
  //   )

  //   return orderDevolutionDto
  // }
}

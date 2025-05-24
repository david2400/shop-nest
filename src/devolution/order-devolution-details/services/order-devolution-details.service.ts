import {HttpException, HttpStatus, Injectable, NotFoundException} from '@nestjs/common'
import {Repository, UpdateResult} from 'typeorm'
import {InjectRepository} from '@nestjs/typeorm'
import {CreateOrderDevolutionDetailInput} from '../dto/create-order-devolution-detail.input'
import {UpdateOrderDevolutionDetailInput} from '../dto/update-order-devolution-detail.input'
import {OrderDevolutionDetail} from '../entities/order-devolution-detail.entity'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {OrderDevolutionDetailInput} from '../dto/order-devolution-detail.input'
import {Mapper} from '@/common/mapper'
import {GenericService} from '@/common/services'

@Injectable()
export class OrderDevolutionDetailsService extends GenericService<
  OrderDevolutionDetail,
  OrderDevolutionDetailInput
> {
  constructor(
    @InjectRepository(OrderDevolutionDetail)
    private readonly devolutionRepository: Repository<OrderDevolutionDetail>
  ) {
    super(OrderDevolutionDetail, OrderDevolutionDetailInput)
  }

  protected getRepository(): Repository<OrderDevolutionDetail> {
    return this.devolutionRepository
  }

  // async createOrderDevolution(devolution: CreateOrderDevolutionInput): Promise<InsertResult> {
  //   try {
  //     console.log(devolution)
  //     const newOrderDevolution: OrderDevolutionDetail = this.getRepository().create(devolution)

  //     console.log(newOrderDevolution)
  //     const result: InsertResult = await this.getRepository().upsert(newOrderDevolution, {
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
  ): Promise<OrderDevolutionDetailInput> {
    try {
      // const result = await this.findOneByName(devolution)

      // if (result.length != 0) {
      //   throw new BadRequestException('OrderDevolutionDetail already registered')
      // }
      const newOrderDevolution: OrderDevolutionDetail = this.getRepository().create(devolution)

      const result: OrderDevolutionDetail = await this.getRepository().save(newOrderDevolution)

      const orderDevolutionDto: OrderDevolutionDetailInput = Mapper.create().entityToDto(
        result,
        OrderDevolutionDetailInput
      )

      return orderDevolutionDto
    } catch (error) {
      return error
    }
  }

  // async delete(id: number): Promise<UpdateResultDto> {
  //   try {
  //     const result: UpdateResult = await this.getRepository().softDelete({
  //       id_order_devolution_detail: id,
  //     })

  //     if (result.affected === 0) {
  //       throw new HttpException(
  //         'OrderDevolutionDetail does not exist or could not be deleted!',
  //         HttpStatus.NOT_FOUND
  //       )
  //     }
  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async restore(id: number): Promise<OrderDevolutionDetailInput> {
  //   try {
  //     const result = await this.getRepository().recover({id_order_devolution_detail: id})
  //     if (result.delete_at === undefined) {
  //       throw new HttpException(
  //         {message: 'OrderDevolutionDetail does not exist or could not be restored!'},
  //         HttpStatus.NOT_FOUND
  //       )
  //     }

  //     const orderDevolutionDto: OrderDevolutionDetailInput = Mapper.create().entityToDto(
  //       result,
  //       OrderDevolutionDetailInput
  //     )

  //     return orderDevolutionDto
  //   } catch (error) {
  //     return error
  //   }
  // }

  async update(id: number, devolution: UpdateOrderDevolutionDetailInput): Promise<UpdateResultDto> {
    try {
      const newOrderDevolution: OrderDevolutionDetail = await this.getRepository().findOneById(id)
      if (!newOrderDevolution) {
        throw new HttpException(
          {message: 'The devolution does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.getRepository().merge(newOrderDevolution, devolution)

      const result: UpdateResult = await this.getRepository().update(id, newOrderDevolution)
      if (result.affected === 0) {
        throw new NotFoundException('devolution does not exist or could not be modify')
      }
      return result
    } catch (error) {
      return error
    }
  }

  // async findOne(id: number): Promise<OrderDevolutionDetailInput> {
  //   const result = await this.getRepository().findOne({
  //     where: {id_order_devolution_detail: id},
  //   })
  //   const orderDevolutionDto: OrderDevolutionDetailInput = Mapper.create().entityToDto(
  //     result,
  //     OrderDevolutionDetailInput
  //   )

  //   return orderDevolutionDto
  // }

  // async findAll(): Promise<OrderDevolutionDetailInput[]> {
  //   const result = await this.getRepository().find({})

  //   const orderDevolutionDto: OrderDevolutionDetailInput[] = Mapper.create().convertToListDto(
  //     result,
  //     OrderDevolutionDetailInput
  //   )

  //   return orderDevolutionDto
  // }
}

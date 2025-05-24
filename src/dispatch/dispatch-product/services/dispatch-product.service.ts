import {HttpException, HttpStatus, Injectable} from '@nestjs/common'
import {Repository, UpdateResult} from 'typeorm'
import {InjectRepository} from '@nestjs/typeorm'
import {DispatchProduct} from '@modules/dispatch/dispatch-product/entities/dispatch-product.entity'
import {CreateDispatchProductInput} from '@modules/dispatch/dispatch-product/dto/create-dispatch-product.input'
import {UpdateDispatchProductInput} from '@modules/dispatch/dispatch-product/dto/update-dispatch-product.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {DispatchProductInput} from '../dto/dispatch-product.input'
import {Mapper} from '@/common/mapper'
import {GenericService} from '@/common/services'

@Injectable()
export class DispatchProductService extends GenericService<DispatchProduct, DispatchProductInput> {
  constructor(
    @InjectRepository(DispatchProduct)
    private readonly dispatchProductRepository: Repository<DispatchProduct>
  ) {
    super(DispatchProduct, DispatchProductInput)
  }

  protected getRepository(): Repository<DispatchProduct> {
    return this.dispatchProductRepository
  }

  async createDispatchProduct(
    dispatchProduct: CreateDispatchProductInput
  ): Promise<DispatchProductInput> {
    try {
      const newDispatchProduct: DispatchProduct = this.getRepository().create(dispatchProduct)

      const result: DispatchProduct = await this.getRepository().save(newDispatchProduct)

      const dispatchProductDto: DispatchProductInput = Mapper.create().entityToDto(
        result,
        DispatchProductInput
      )

      return dispatchProductDto
    } catch (error) {
      return error
    }
  }

  // async delete(id: number): Promise<UpdateResultDto> {
  //   try {
  //     const result: UpdateResult = await this.getRepository().softDelete({
  //       id_dispatch_product: id,
  //     })

  //     if (result.affected === 0) {
  //       throw new HttpException(
  //         'DispatchProduct does not exist or could not be deleted!',
  //         HttpStatus.NOT_FOUND
  //       )
  //     }
  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async restore(id: number): Promise<DispatchProductInput> {
  //   try {
  //     const result = await this.getRepository().recover({id_dispatch_product: id})

  //     if (result.delete_at === undefined) {
  //       throw new HttpException(
  //         {message: 'DispatchProduct does not exist or could not be restored!'},
  //         HttpStatus.NOT_FOUND
  //       )
  //     }

  //     const dispatchProductDto: DispatchProductInput = Mapper.create().entityToDto(
  //       result,
  //       DispatchProductInput
  //     )

  //     return dispatchProductDto
  //   } catch (error) {
  //     return error
  //   }
  // }

  async update(id: number, dispatchProduct: UpdateDispatchProductInput): Promise<UpdateResultDto> {
    try {
      const newDispatchProduct: DispatchProduct = await this.getRepository().findOneById(id)
      if (!newDispatchProduct) {
        throw new HttpException(
          {message: 'The dispatchProduct does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.getRepository().merge(newDispatchProduct, dispatchProduct)

      const result: UpdateResult = await this.getRepository().update(id, newDispatchProduct)
      // if (result.affected === 0) {
      //   throw new NotFoundException('dispatchProduct does not exist or could not be modify')
      // }
      return result
    } catch (error) {
      return error
    }
  }

  // async findOne(id: number): Promise<DispatchProductInput> {
  //   const result: DispatchProduct = await this.getRepository().findOne({
  //     where: {id_dispatch_product: id},
  //   })

  //   const dispatchProductDto: DispatchProductInput = Mapper.create().entityToDto(
  //     result,
  //     DispatchProductInput
  //   )

  //   return dispatchProductDto
  // }

  // async findAll(): Promise<DispatchProductInput[]> {
  //   const result: DispatchProduct[] = await this.getRepository().find({})

  //   const dispatchProductDto: DispatchProductInput[] = Mapper.create().convertToListDto(
  //     result,
  //     DispatchProductInput
  //   )

  //   return dispatchProductDto
  // }
}

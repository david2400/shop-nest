import {HttpException, HttpStatus, Injectable} from '@nestjs/common'
import {Repository, UpdateResult} from 'typeorm'
import {InjectRepository} from '@nestjs/typeorm'
import {DispatchProduct} from '@modules/dispatch/dispatch-product/entities/dispatch-product.entity'
import {CreateDispatchProductInput} from '@modules/dispatch/dispatch-product/dto/create-dispatch-product.input'
import {UpdateDispatchProductInput} from '@modules/dispatch/dispatch-product/dto/update-dispatch-product.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Injectable()
export class DispatchProductService {
  constructor(
    @InjectRepository(DispatchProduct)
    private readonly dispatchProductRepository: Repository<DispatchProduct>
  ) {}

  async createDispatchProduct(
    dispatchProduct: CreateDispatchProductInput
  ): Promise<DispatchProduct> {
    try {
      // const result = await this.findOneByName(dispatchProduct)

      // if (result.length != 0) {
      //   throw new BadRequestException('DispatchProduct already registered')
      // }
      const newDispatchProduct: DispatchProduct =
        this.dispatchProductRepository.create(dispatchProduct)

      const results: DispatchProduct = await this.dispatchProductRepository.save(newDispatchProduct)

      return results
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      const result: UpdateResult = await this.dispatchProductRepository.softDelete({
        id_dispatch_product: id,
      })

      if (result.affected === 0) {
        throw new HttpException(
          'DispatchProduct does not exist or could not be deleted!',
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  async restore(id: number): Promise<DispatchProduct> {
    try {
      const result = await this.dispatchProductRepository.recover({id_dispatch_product: id})
      if (result.delete_at === undefined) {
        throw new HttpException(
          {message: 'DispatchProduct does not exist or could not be restored!'},
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  async update(id: number, dispatchProduct: UpdateDispatchProductInput): Promise<UpdateResultDto> {
    try {
      const newDispatchProduct: DispatchProduct =
        await this.dispatchProductRepository.findOneById(id)
      if (!newDispatchProduct) {
        throw new HttpException(
          {message: 'The dispatchProduct does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.dispatchProductRepository.merge(newDispatchProduct, dispatchProduct)

      const result: UpdateResult = await this.dispatchProductRepository.update(
        id,
        newDispatchProduct
      )
      // if (result.affected === 0) {
      //   throw new NotFoundException('dispatchProduct does not exist or could not be modify')
      // }
      return result
    } catch (error) {
      return error
    }
  }

  async findOne(id: number): Promise<DispatchProduct> {
    const result = await this.dispatchProductRepository.findOne({
      where: {id_dispatch_product: id},
    })
    return result
  }

  async findAll(): Promise<DispatchProduct[]> {
    const result = await this.dispatchProductRepository.find({})
    return result
  }
}

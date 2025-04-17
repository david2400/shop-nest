import {HttpException, HttpStatus, Injectable, NotFoundException} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {ProductOrder} from '../entities/product-order.entity'

// import {ProductService} from '@modules/inventory/product/services/product.service'
// import {CreateProductOrderInput} from '../dto/create-product-order.input'
import {UpdateProductOrderInput} from '../dto/update-product-order.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Injectable()
export class ProductOrderService {
  constructor(
    @InjectRepository(ProductOrder)
    private readonly productOrderRepository: Repository<ProductOrder>
  ) {}

  // async createProduct(product: CreateProductComboDto): Promise<any> {
  //   try {
  //     const result = await this.findOneByName(product)
  //     if (result.length != 0) {
  //       throw new BadRequestException('Product already registered')
  //     }
  //     const newProductCombo = this.productOrderRepository.create(product)

  //     const results = await this.productOrderRepository.save(newProduct)

  //     return results
  //   } catch (error) {
  //     return error
  //   }
  // }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      const result: UpdateResult = await this.productOrderRepository.softDelete({
        id_product_order: id,
      })
      if (result.affected === 0) {
        throw new NotFoundException('subcategory does not exist or could not be deleted')
      }
      return result
    } catch (error) {
      return error
    }
  }

  async restore(id: number) {
    try {
      const result = await this.productOrderRepository.recover({id_product_order: id})
      if (result.delete_at === undefined) {
        throw new NotFoundException('subcategory does not exist or could not be restored')
      }
      return result
    } catch (error) {
      return error
    }
  }

  async update(id: number, productOrder: UpdateProductOrderInput): Promise<UpdateResultDto> {
    try {
      const newProductOrder: ProductOrder = await this.productOrderRepository.findOneById(id)
      if (!newProductOrder) {
        throw new HttpException(
          {message: 'The products of order does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }
      this.productOrderRepository.merge(newProductOrder, productOrder)

      const result: UpdateResult = await this.productOrderRepository.update(id, newProductOrder)
      if (result.affected === 0) {
        throw new NotFoundException('subcategory does not exist or could not be modify')
      }
      return result
    } catch (error) {
      return error
    }
  }

  // async findOneByName(product: any): Promise<any[]> {
  //   try {
  //     const result = await this.productOrderRepository.find({
  //       where: {name: product.name},
  //     })
  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  async findOne(id: number) {
    try {
      const result = await this.productOrderRepository.findOne({
        where: {id_product_order: id},
      })
      return result
    } catch (error) {
      return error
    }
  }

  async findAll() {
    try {
      const result = await this.productOrderRepository.find({})
      return result
    } catch (error) {
      return error
    }
  }
}

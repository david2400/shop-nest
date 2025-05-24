import {HttpException, HttpStatus, Injectable, NotFoundException} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {ProductOrder} from '../entities/product-order.entity'

// import {ProductService} from '@modules/inventory/product/services/product.service'
// import {CreateProductOrderInput} from '../dto/create-product-order.input'
import {UpdateProductOrderInput} from '../dto/update-product-order.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {ProductOrderInput} from '../dto/product-order.input'
// import {Mapper} from '@/common/mapper'
import {GenericService} from '@/common/services'

@Injectable()
export class ProductOrderService extends GenericService<ProductOrder, ProductOrderInput> {
  constructor(
    @InjectRepository(ProductOrder)
    private readonly productOrderRepository: Repository<ProductOrder>
  ) {
    super(ProductOrder, ProductOrderInput) // ✅ MUST call super()
  }

  protected getRepository(): Repository<ProductOrder> {
    return this.productOrderRepository
  }

  // async createProduct(product: CreateProductComboDto): Promise<any> {
  //   try {
  //     const result = await this.findOneByName(product)
  //     if (result.length != 0) {
  //       throw new BadRequestException('Product already registered')
  //     }
  //     const newProductCombo = this.getRepository().create(product)

  //     const results = await this.getRepository().save(newProduct)

  //     return results
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async delete(id: number): Promise<UpdateResultDto> {
  //   try {
  //     const result: UpdateResult = await this.getRepository().softDelete({
  //       id_product_order: id,
  //     })
  //     if (result.affected === 0) {
  //       throw new NotFoundException('subcategory does not exist or could not be deleted')
  //     }
  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async restore(id: number): Promise<ProductOrderInput> {
  //   try {
  //     const result = await this.getRepository().recover({id_product_order: id})
  //     if (result.delete_at === undefined) {
  //       throw new NotFoundException('subcategory does not exist or could not be restored')
  //     }

  //     const productOrderDto: ProductOrderInput = Mapper.create().entityToDto(
  //       result,
  //       ProductOrderInput
  //     )

  //     return productOrderDto
  //   } catch (error) {
  //     return error
  //   }
  // }

  async update(id: number, productOrder: UpdateProductOrderInput): Promise<UpdateResultDto> {
    try {
      const newProductOrder: ProductOrder = await this.getRepository().findOneById(id)
      if (!newProductOrder) {
        throw new HttpException(
          {message: 'The products of order does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }
      this.getRepository().merge(newProductOrder, productOrder)

      const result: UpdateResult = await this.getRepository().update(id, newProductOrder)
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
  //     const result = await this.getRepository().find({
  //       where: {name: product.name},
  //     })
  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async findOne(id: number): Promise<ProductOrderInput> {
  //   try {
  //     const result = await this.getRepository().findOne({
  //       where: {id_product_order: id},
  //     })

  //     const productOrderDto: ProductOrderInput = Mapper.create().entityToDto(
  //       result,
  //       ProductOrderInput
  //     )

  //     return productOrderDto
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async findAll(): Promise<ProductOrderInput[]> {
  //   try {
  //     const result = await this.getRepository().find({})

  //     const productOrderDto: ProductOrderInput[] = Mapper.create().convertToListDto(
  //       result,
  //       ProductOrderInput
  //     )

  //     return productOrderDto
  //   } catch (error) {
  //     return error
  //   }
  // }
}

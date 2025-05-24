import {HttpException, HttpStatus, Injectable, NotFoundException} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {ProductCombo} from '../entities/product-combo.entity'
// import {CreateProductComboInput} from '../dto/create-product-combo.input'
import {UpdateProductComboInput} from '../dto/update-product-combo.input'
// import {ProductService} from '../../product/services/product.service'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {GenericService} from '@/common/services'
import {ProductComboInput} from '../dto/product-combo.input'

@Injectable()
export class ProductCombosService extends GenericService<ProductCombo, ProductComboInput> {
  constructor(
    @InjectRepository(ProductCombo)
    private readonly productComboRepository: Repository<ProductCombo>
    // private productService: ProductService
  ) {
    super(ProductCombo, ProductComboInput)
  }

  protected getRepository(): Repository<ProductCombo> {
    return this.productComboRepository
  }

  // async createProduct(product: CreateProductComboDto): Promise<any> {
  //   try {
  //     const result = await this.findOneByName(product)
  //     if (result.length != 0) {
  //       throw new BadRequestException('Product already registered')
  //     }
  //     const newProductCombo = this.getRepository().create(product)

  //     const brand = await this.productService.findOne(product.brandId)
  //     if (!brand) {
  //       throw new NotFoundException('brand does not exist or could not be restored')
  //     }
  //     newProduct.brand = brand

  //     const results = await this.getRepository().save(newProduct)

  //     return results
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async delete(id: number): Promise<UpdateResultDto> {
  //   try {
  //     const result: UpdateResult = await this.getRepository().softDelete({
  //       id_product_combo: id,
  //     })
  //     if (result.affected === 0) {
  //       throw new NotFoundException('subcategory does not exist or could not be deleted')
  //     }
  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async restore(id: number) {
  //   try {
  //     const result = await this.getRepository().recover({id_product_combo: id})
  //     if (result.delete_at === undefined) {
  //       throw new NotFoundException('subcategory does not exist or could not be restored')
  //     }
  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  async update(id: number, productCombo: UpdateProductComboInput): Promise<UpdateResultDto> {
    try {
      const newProductCombo: ProductCombo = await this.getRepository().findOneById(id)
      if (!newProductCombo) {
        throw new HttpException(
          {message: 'The subcategory does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }
      this.getRepository().merge(newProductCombo, productCombo)
      const result: UpdateResult = await this.getRepository().update(id, newProductCombo)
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

  // async findOne(id: number) {
  //   try {
  //     const result = await this.getRepository().findOne({
  //       where: {id_product_combo: id},
  //     })
  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async findAll() {
  //   try {
  //     const result = await this.getRepository().find({})
  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }
}

import {HttpException, HttpStatus, Injectable, NotFoundException} from '@nestjs/common'
import {CreateProductFeatureInput} from '../dto/create-product_feature.input'
import {UpdateProductFeatureInput} from '../dto/update-product_feature.input'
import {InjectRepository} from '@nestjs/typeorm'
import {ProductFeature} from '../entities/product-feature.entity'
import {Repository, UpdateResult} from 'typeorm'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {Mapper} from '@/common/mapper'
import {ProductFeatureInput} from '../dto/product-feature.input'
import {GenericService} from '@/common/services'

@Injectable()
export class ProductFeatureService extends GenericService<ProductFeature, ProductFeatureInput> {
  constructor(
    @InjectRepository(ProductFeature)
    private readonly productFeatureRepository: Repository<ProductFeature>
  ) {
    super(ProductFeature, ProductFeatureInput)
  }

  protected getRepository(): Repository<ProductFeature> {
    return this.productFeatureRepository
  }

  // async createOrderProductFeature(ProductFeature: CreateOrderProductFeatureInput): Promise<InsertResult> {
  //   try {
  //     console.log(ProductFeature)
  //     const newProductFeature: ProductFeature = this.getRepository().create(ProductFeature)

  //     console.log(newProductFeature)
  //     const result: InsertResult = await this.getRepository().upsert(newProductFeature, {
  //       conflictPaths: {
  //         name: true,
  //       },
  //     })
  //     console.log(result)
  //     if (result.raw.affectedRows === 0) {
  //       throw new ConflictException('ProductFeature with the same name already exists')
  //     }

  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  async createProductFeature(
    productFeature: CreateProductFeatureInput
  ): Promise<ProductFeatureInput> {
    try {
      // const result = await this.findOneByName(ProductFeature)

      // if (result.length != 0) {
      //   throw new BadRequestException('ProductFeature already registered')
      // }
      const newProductFeature: ProductFeature = this.getRepository().create(productFeature)

      const result: ProductFeature = await this.getRepository().save(newProductFeature)

      const productFeatureDto: ProductFeatureInput = Mapper.create().entityToDto(
        result,
        ProductFeatureInput
      )

      return productFeatureDto
    } catch (error) {
      return error
    }
  }

  // async delete(id: number): Promise<UpdateResultDto> {
  //   try {
  //     const result: UpdateResult = await this.getRepository().softDelete({
  //       product_id: id,
  //     })

  //     if (result.affected === 0) {
  //       throw new HttpException(
  //         'ProductFeature does not exist or could not be deleted!',
  //         HttpStatus.NOT_FOUND
  //       )
  //     }
  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async restore(id: number): Promise<ProductFeatureInput> {
  //   try {
  //     const result: ProductFeature = await this.getRepository().recover({
  //       product_id: id,
  //     })

  //     if (result.delete_at === undefined) {
  //       throw new HttpException(
  //         {message: 'ProductFeature does not exist or could not be restored!'},
  //         HttpStatus.NOT_FOUND
  //       )
  //     }

  //     const productFeatureDto: ProductFeatureInput = Mapper.create().entityToDto(
  //       result,
  //       ProductFeatureInput
  //     )

  //     return productFeatureDto
  //   } catch (error) {
  //     return error
  //   }
  // }

  async update(id: number, productFeature: UpdateProductFeatureInput): Promise<UpdateResultDto> {
    try {
      const newProductFeature: ProductFeature = await this.getRepository().findOneById(id)
      if (!newProductFeature) {
        throw new HttpException(
          {message: 'The ProductFeature does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.getRepository().merge(newProductFeature, productFeature)

      const result: UpdateResult = await this.getRepository().update(id, newProductFeature)

      if (result.affected === 0) {
        throw new NotFoundException('ProductFeature does not exist or could not be modify')
      }

      return result
    } catch (error) {
      return error
    }
  }

  // async findOne(id: number): Promise<ProductFeatureInput> {
  //   const result = await this.getRepository().findOne({
  //     where: {product_id: id},
  //   })

  //   const productFeatureListDto: ProductFeatureInput = Mapper.create().entityToDto(
  //     result,
  //     ProductFeatureInput
  //   )

  //   return productFeatureListDto
  // }

  // async findAll(): Promise<ProductFeatureInput[]> {
  //   const result: ProductFeature[] = await this.getRepository().find({})

  //   const productFeatureListDto: ProductFeatureInput[] = Mapper.create().convertToListDto(
  //     result,
  //     ProductFeatureInput
  //   )

  //   return productFeatureListDto
  // }
}

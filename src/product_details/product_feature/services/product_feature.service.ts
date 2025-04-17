import {HttpException, HttpStatus, Injectable} from '@nestjs/common'
import {CreateProductFeatureInput} from '../dto/create-product_feature.input'
import {UpdateProductFeatureInput} from '../dto/update-product_feature.input'
import {InjectRepository} from '@nestjs/typeorm'
import {ProductFeature} from '../entities/product_feature.entity'
import {Repository, UpdateResult} from 'typeorm'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Injectable()
export class ProductFeatureService {
  constructor(
    @InjectRepository(ProductFeature)
    private readonly productFeatureRepository: Repository<ProductFeature>
  ) {}

  // async createOrderProductFeature(ProductFeature: CreateOrderProductFeatureInput): Promise<InsertResult> {
  //   try {
  //     console.log(ProductFeature)
  //     const newProductFeature: ProductFeature = this.productFeatureRepository.create(ProductFeature)

  //     console.log(newProductFeature)
  //     const result: InsertResult = await this.productFeatureRepository.upsert(newProductFeature, {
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

  async createProductFeature(productFeature: CreateProductFeatureInput): Promise<ProductFeature> {
    try {
      // const result = await this.findOneByName(ProductFeature)

      // if (result.length != 0) {
      //   throw new BadRequestException('ProductFeature already registered')
      // }
      const newProductFeature: ProductFeature = this.productFeatureRepository.create(productFeature)

      const results: ProductFeature = await this.productFeatureRepository.save(newProductFeature)

      return results
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      const result: UpdateResult = await this.productFeatureRepository.softDelete({
        product_id: id,
      })

      if (result.affected === 0) {
        throw new HttpException(
          'ProductFeature does not exist or could not be deleted!',
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  async restore(id: number): Promise<ProductFeature> {
    try {
      const result = await this.productFeatureRepository.recover({
        product_id: id,
      })
      if (result.delete_at === undefined) {
        throw new HttpException(
          {message: 'ProductFeature does not exist or could not be restored!'},
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  async update(id: number, productFeature: UpdateProductFeatureInput): Promise<UpdateResultDto> {
    try {
      const newProductFeature: ProductFeature = await this.productFeatureRepository.findOneById(id)
      if (!newProductFeature) {
        throw new HttpException(
          {message: 'The ProductFeature does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.productFeatureRepository.merge(newProductFeature, productFeature)

      const result: UpdateResult = await this.productFeatureRepository.update(id, newProductFeature)
      // if (result.affected === 0) {
      //   throw new NotFoundException('ProductFeature does not exist or could not be modify')
      // }
      return result
    } catch (error) {
      return error
    }
  }

  async findOne(id: number): Promise<ProductFeature> {
    const result = await this.productFeatureRepository.findOne({
      where: {product_id: id},
    })
    return result
  }

  async findAll(): Promise<ProductFeature[]> {
    const result = await this.productFeatureRepository.find({})
    return result
  }
}

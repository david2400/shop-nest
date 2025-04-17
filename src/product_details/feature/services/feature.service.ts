import {HttpException, HttpStatus, Injectable} from '@nestjs/common'
import {CreateFeatureInput} from '../dto/create-feature.input'
import {UpdateFeatureInput} from '../dto/update-feature.input'
import {Feature} from '../entities/feature.entity'
import {Repository, UpdateResult} from 'typeorm'
import {InjectRepository} from '@nestjs/typeorm'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Injectable()
export class FeatureService {
  constructor(
    @InjectRepository(Feature)
    private readonly featureRepository: Repository<Feature>
  ) {}

  // async createOrderProductFeature(Feature: CreateOrderProductFeatureInput): Promise<InsertResult> {
  //   try {
  //     console.log(Feature)
  //     const newProductFeature: Feature = this.featureRepository.create(Feature)

  //     console.log(newProductFeature)
  //     const result: InsertResult = await this.featureRepository.upsert(newProductFeature, {
  //       conflictPaths: {
  //         name: true,
  //       },
  //     })
  //     console.log(result)
  //     if (result.raw.affectedRows === 0) {
  //       throw new ConflictException('Feature with the same name already exists')
  //     }

  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  async createFeature(productFeature: CreateFeatureInput): Promise<Feature> {
    try {
      // const result = await this.findOneByName(Feature)

      // if (result.length != 0) {
      //   throw new BadRequestException('Feature already registered')
      // }
      const newProductFeature: Feature = this.featureRepository.create(productFeature)

      const results: Feature = await this.featureRepository.save(newProductFeature)

      return results
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      const result: UpdateResult = await this.featureRepository.softDelete({
        id_feature: id,
      })

      if (result.affected === 0) {
        throw new HttpException(
          'Feature does not exist or could not be deleted!',
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  async restore(id: number): Promise<Feature> {
    try {
      const result = await this.featureRepository.recover({
        id_feature: id,
      })
      if (result.delete_at === undefined) {
        throw new HttpException(
          {message: 'Feature does not exist or could not be restored!'},
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  async update(id: number, productFeature: UpdateFeatureInput): Promise<UpdateResultDto> {
    try {
      const newProductFeature: Feature = await this.featureRepository.findOneById(id)
      if (!newProductFeature) {
        throw new HttpException(
          {message: 'The Feature does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.featureRepository.merge(newProductFeature, productFeature)

      const result: UpdateResult = await this.featureRepository.update(id, newProductFeature)
      // if (result.affected === 0) {
      //   throw new NotFoundException('Feature does not exist or could not be modify')
      // }
      return result
    } catch (error) {
      return error
    }
  }

  async findOne(id: number): Promise<Feature> {
    const result = await this.featureRepository.findOne({
      where: {id_feature: id},
    })
    return result
  }

  async findAll(): Promise<Feature[]> {
    const result = await this.featureRepository.find({})
    return result
  }
}

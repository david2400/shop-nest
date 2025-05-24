import {HttpException, HttpStatus, Injectable, NotFoundException} from '@nestjs/common'
import {CreateFeatureInput} from '../dto/create-feature.input'
import {UpdateFeatureInput} from '../dto/update-feature.input'
import {Feature} from '../entities/feature.entity'
import {Repository, UpdateResult} from 'typeorm'
import {InjectRepository} from '@nestjs/typeorm'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {FeatureInput} from '../dto/feature.input'
import {Mapper} from '@/common/mapper'
import {GenericService} from '@/common/services'

@Injectable()
export class FeatureService extends GenericService<Feature, FeatureInput> {
  constructor(
    @InjectRepository(Feature)
    private readonly featureRepository: Repository<Feature>
  ) {
    super(Feature, FeatureInput)
  }

  protected getRepository(): Repository<Feature> {
    return this.featureRepository
  }

  async createFeature(productFeature: CreateFeatureInput): Promise<FeatureInput> {
    try {
      // const result = await this.findOneByName(Feature)

      // if (result.length != 0) {
      //   throw new BadRequestException('Feature already registered')
      // }
      const newProductFeature: Feature = this.getRepository().create(productFeature)

      const result: Feature = await this.getRepository().save(newProductFeature)

      const featureDto: FeatureInput = Mapper.create().entityToDto(result, FeatureInput)

      return featureDto
    } catch (error) {
      return error
    }
  }

  // async delete(id: number): Promise<UpdateResultDto> {
  //   try {
  //     const result: UpdateResult = await this.getRepository().softDelete({
  //       id_feature: id,
  //     })

  //     if (result.affected === 0) {
  //       throw new HttpException(
  //         'Feature does not exist or could not be deleted!',
  //         HttpStatus.NOT_FOUND
  //       )
  //     }
  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async restore(id: number): Promise<FeatureInput> {
  //   try {
  //     const result: Feature = await this.getRepository().recover({
  //       id_feature: id,
  //     })

  //     if (result.delete_at === undefined) {
  //       throw new HttpException(
  //         {message: 'Feature does not exist or could not be restored!'},
  //         HttpStatus.NOT_FOUND
  //       )
  //     }

  //     const featureDto: FeatureInput = Mapper.create().entityToDto(result, FeatureInput)

  //     return featureDto
  //   } catch (error) {
  //     return error
  //   }
  // }

  async update(id: number, productFeature: UpdateFeatureInput): Promise<UpdateResultDto> {
    try {
      const newProductFeature: Feature = await this.getRepository().findOneById(id)
      if (!newProductFeature) {
        throw new HttpException(
          {message: 'The Feature does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.getRepository().merge(newProductFeature, productFeature)

      const result: UpdateResult = await this.getRepository().update(id, newProductFeature)
      if (result.affected === 0) {
        throw new NotFoundException('Feature does not exist or could not be modify')
      }

      return result
    } catch (error) {
      return error
    }
  }

  // async findOne(id: number): Promise<FeatureInput> {
  //   const result: Feature = await this.getRepository().findOne({
  //     where: {id_feature: id},
  //   })

  //   const featureDto: FeatureInput = Mapper.create().entityToDto(result, FeatureInput)

  //   return featureDto
  // }

  // async findAll(): Promise<FeatureInput[]> {
  //   const result: Feature[] = await this.getRepository().find({})

  //   const featureListDto: FeatureInput[] = Mapper.create().convertToListDto(result, FeatureInput)

  //   return featureListDto
  // }
}

import {Resolver, Query, Mutation, Args} from '@nestjs/graphql'
import {FeatureService} from '../services/feature.service'
import {CreateFeatureInput} from '../dto/create-feature.input'
import {UpdateFeatureInput} from '../dto/update-feature.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {Feature} from '../entities/feature.entity'
import {FeatureInput} from '../dto/feature.input'

@Resolver(() => Feature)
export class FeatureResolver {
  constructor(private readonly featureService: FeatureService) {}

  @Mutation(() => FeatureInput)
  async createFeature(
    @Args('feature') createFeatureInput: CreateFeatureInput
  ): Promise<FeatureInput> {
    return await this.featureService.createFeature(createFeatureInput)
  }

  @Mutation(() => UpdateResultDto)
  async updateFeature(
    @Args('feature') updateFeatureInput: UpdateFeatureInput
  ): Promise<UpdateResultDto> {
    return await this.featureService.update(updateFeatureInput.id_feature, updateFeatureInput)
  }

  @Mutation(() => UpdateResultDto)
  async removeFeature(@Args('id') id: number): Promise<UpdateResultDto> {
    return await this.featureService.deleteById(id)
  }

  @Query(() => [FeatureInput])
  async findAllFeature(): Promise<FeatureInput[]> {
    return await this.featureService.findAll()
  }

  @Query(() => FeatureInput)
  async findOneFeature(@Args('id') id: number): Promise<FeatureInput> {
    return await this.featureService.findOne(id)
  }
}

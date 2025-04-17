import {Resolver, Query, Mutation, Args} from '@nestjs/graphql'
import {FeatureService} from '../services/feature.service'
import {CreateFeatureInput} from '../dto/create-feature.input'
import {UpdateFeatureInput} from '../dto/update-feature.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver('Feature')
export class FeatureResolver {
  constructor(private readonly featureService: FeatureService) {}

  @Mutation('createFeature')
  create(@Args('createFeatureInput') createFeatureInput: CreateFeatureInput) {
    return this.featureService.createFeature(createFeatureInput)
  }

  @Query('feature')
  findAll() {
    return this.featureService.findAll()
  }

  @Query('feature')
  findOne(@Args('id') id: number) {
    return this.featureService.findOne(id)
  }

  @Mutation('updateFeature')
  update(@Args('updateFeatureInput') updateFeatureInput: UpdateFeatureInput) {
    return this.featureService.update(updateFeatureInput.id_feature, updateFeatureInput)
  }

  @Mutation(() => UpdateResultDto)
  remove(@Args('id') id: number) {
    return this.featureService.delete(id)
  }
}

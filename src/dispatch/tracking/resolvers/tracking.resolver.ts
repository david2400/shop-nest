import {Resolver, Mutation, Args, Int} from '@nestjs/graphql'
import {TrackingService} from '@modules/dispatch/tracking/services/tracking.service'
import {Tracking} from '@modules/dispatch/tracking/entities/tracking.entity'
// import {CreateTrackingInput} from '@modules/dispatch/tracking/dto/create-tracking.input'
// import {UpdateTrackingInput} from '@modules/dispatch/tracking/dto/update-tracking.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => Tracking)
export class TrackingResolver {
  constructor(private readonly trackingService: TrackingService) {}

  // @Mutation(() => Tracking)
  // async createTracking(@Args('tracking') createTrackingInput: CreateTrackingInput) {
  //   return await this.trackingService.createTracking(createTrackingInput)
  // }

  // @Query(() => [Tracking])
  // async findAllTracking() {
  //   return await this.trackingService.findAll()
  // }

  // @Query(() => Tracking)
  // async findOneTracking(@Args('id', {type: () => Int}) id: number) {
  //   return await this.trackingService.findOne(id)
  // }

  // @Mutation(() => UpdateResultDto)
  // async updateTracking(
  //   @Args('tracking') updateTrackingInput: UpdateTrackingInput
  // ): Promise<UpdateResultDto> {
  //   return await this.trackingService.update(updateTrackingInput.id_trancking, updateTrackingInput)
  // }

  @Mutation(() => UpdateResultDto)
  async removeTracking(@Args('id', {type: () => Int}) id: number): Promise<UpdateResultDto> {
    return await this.trackingService.deleteById(id)
  }
}

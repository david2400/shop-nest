import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {TrackingService} from '@modules/dispatch/tracking/services/tracking.service'
import {Tracking} from '@modules/dispatch/tracking/entities/tracking.entity'
import {CreateTrackingInput} from '@modules/dispatch/tracking/dto/create-tracking.input'
import {UpdateTrackingInput} from '@modules/dispatch/tracking/dto/update-tracking.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => Tracking)
export class TrackingResolver {
  constructor(private readonly trackingService: TrackingService) {}

  @Mutation(() => Tracking)
  createTracking(@Args('tracking') createTrackingInput: CreateTrackingInput) {
    return this.trackingService.createTracking(createTrackingInput)
  }

  @Query(() => [Tracking])
  findAllTracking() {
    return this.trackingService.findAll()
  }

  @Query(() => Tracking)
  findOneTracking(@Args('id', {type: () => Int}) id: number) {
    return this.trackingService.findOne(id)
  }

  @Mutation(() => Tracking)
  updateTracking(@Args('tracking') updateTrackingInput: UpdateTrackingInput) {
    return this.trackingService.update(updateTrackingInput.id_trancking, updateTrackingInput)
  }

  @Mutation(() => UpdateResultDto)
  removeTracking(@Args('id', {type: () => Int}) id: number) {
    return this.trackingService.delete(id)
  }
}

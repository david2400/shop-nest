import {HttpException, HttpStatus, Injectable} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {Tracking} from '@modules/dispatch/tracking/entities/tracking.entity'
// import {CreateTrackingInput} from '@modules/dispatch/tracking/dto/create-tracking.input'
// import {UpdateTrackingInput} from '@modules/dispatch/tracking/dto/update-tracking.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {TrackingInput} from '../dto/tracking.input'
// import {Mapper} from '@/common/mapper'
import {GenericService} from '@/common/services'

@Injectable()
export class TrackingService extends GenericService<Tracking, TrackingInput> {
  constructor(
    @InjectRepository(Tracking)
    private readonly trackingRepository: Repository<Tracking>
  ) {
    super(Tracking, TrackingInput)
  }

  protected getRepository(): Repository<Tracking> {
    return this.trackingRepository
  }

  // async createTracking(tracking: CreateTrackingInput): Promise<TrackingInput> {
  //   try {
  //     const newTracking: Tracking = this.getRepository().create(tracking)

  //     const result: Tracking = await this.getRepository().save(newTracking)

  //     const trackingDto: TrackingInput = Mapper.create().entityToDto(result, TrackingInput)

  //     return trackingDto
  //   } catch (error) {
  //     return error
  //   }
  // }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      const result: UpdateResult = await this.getRepository().softDelete({id_trancking: id})

      if (result.affected === 0) {
        throw new HttpException(
          'Tracking does not exist or could not be deleted!',
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  // async restore(id: number): Promise<TrackingInput> {
  //   try {
  //     const result: Tracking = await this.getRepository().recover({id_trancking: id})
  //     if (result.delete_at === undefined) {
  //       throw new HttpException(
  //         {message: 'Tracking does not exist or could not be restored!'},
  //         HttpStatus.NOT_FOUND
  //       )
  //     }

  //     const trackingDto: TrackingInput = Mapper.create().entityToDto(result, TrackingInput)

  //     return trackingDto
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async update(id: number, tracking: UpdateTrackingInput): Promise<UpdateResultDto> {
  //   try {
  //     const newTracking: Tracking = await this.getRepository().findOneById(id)
  //     if (!newTracking) {
  //       throw new HttpException(
  //         {message: 'The tracking does not exist or could not be modify!'},
  //         HttpStatus.NOT_FOUND
  //       )
  //     }

  //     this.getRepository().merge(newTracking, tracking)

  //     const result: UpdateResult = await this.getRepository().update(id, newTracking)
  //     if (result.affected === 0) {
  //       throw new NotFoundException('tracking does not exist or could not be modify')
  //     }

  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async findOne(id: number): Promise<Tracking> {
  //   const result = await this.getRepository().findOne({
  //     where: {id_trancking: id},
  //   })
  //   return result
  // }

  // async findAll(): Promise<Tracking[]> {
  //   const result = await this.getRepository().find({})

  //   return result
  // }
}

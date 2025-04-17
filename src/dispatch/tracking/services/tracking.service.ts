import {HttpException, HttpStatus, Injectable} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {Tracking} from '@modules/dispatch/tracking/entities/tracking.entity'
import {CreateTrackingInput} from '@modules/dispatch/tracking/dto/create-tracking.input'
import {UpdateTrackingInput} from '@modules/dispatch/tracking/dto/update-tracking.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Injectable()
export class TrackingService {
  constructor(
    @InjectRepository(Tracking)
    private readonly trackingRepository: Repository<Tracking>
  ) {}

  async createTracking(tracking: CreateTrackingInput): Promise<Tracking> {
    try {
      // const result = await this.findOneByName(tracking)

      // if (result.length != 0) {
      //   throw new BadRequestException('Tracking already registered')
      // }
      const newTracking: Tracking = this.trackingRepository.create(tracking)

      const results: Tracking = await this.trackingRepository.save(newTracking)

      return results
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      const result: UpdateResult = await this.trackingRepository.softDelete({id_trancking: id})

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

  async restore(id: number): Promise<Tracking> {
    try {
      const result: Tracking = await this.trackingRepository.recover({id_trancking: id})
      if (result.delete_at === undefined) {
        throw new HttpException(
          {message: 'Tracking does not exist or could not be restored!'},
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  async update(id: number, tracking: UpdateTrackingInput): Promise<UpdateResultDto> {
    try {
      const newTracking: Tracking = await this.trackingRepository.findOneById(id)
      if (!newTracking) {
        throw new HttpException(
          {message: 'The tracking does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.trackingRepository.merge(newTracking, tracking)

      const result: UpdateResult = await this.trackingRepository.update(id, newTracking)
      // if (result.affected === 0) {
      //   throw new NotFoundException('tracking does not exist or could not be modify')
      // }
      return result
    } catch (error) {
      return error
    }
  }

  async findOne(id: number): Promise<Tracking> {
    const result = await this.trackingRepository.findOne({
      where: {id_trancking: id},
    })
    return result
  }

  async findAll(): Promise<Tracking[]> {
    const result = await this.trackingRepository.find({})
    return result
  }
}

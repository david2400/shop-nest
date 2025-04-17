import {HttpException, HttpStatus, Injectable} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {DispatchDetail} from '../entities/dispatch-detail.entity'
import {CreateDispatchDetailInput} from '../dto/create-dispatch-detail.input'
import {UpdateDispatchDetailInput} from '../dto/update-dispatch-detail.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Injectable()
export class DispatchDetailsService {
  constructor(
    @InjectRepository(DispatchDetail)
    private readonly dispatchDetailsRepository: Repository<DispatchDetail>
  ) {}

  async createDispatchDetail(dispatchDetails: CreateDispatchDetailInput): Promise<DispatchDetail> {
    try {
      // const result = await this.findOneByName(dispatchDetails)

      // if (result.length != 0) {
      //   throw new BadRequestException('dispatch details already registered')
      // }
      const newDispatchDetail: DispatchDetail =
        this.dispatchDetailsRepository.create(dispatchDetails)

      const results: DispatchDetail = await this.dispatchDetailsRepository.save(newDispatchDetail)

      return results
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      const result: UpdateResult = await this.dispatchDetailsRepository.softDelete({
        id_dispatch_detail: id,
      })

      if (result.affected === 0) {
        throw new HttpException(
          'dispatch details does not exist or could not be deleted!',
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  async restore(id: number): Promise<DispatchDetail> {
    try {
      const result = await this.dispatchDetailsRepository.recover({id_dispatch_detail: id})
      if (result.delete_at === undefined) {
        throw new HttpException(
          {message: 'dispatch details does not exist or could not be restored!'},
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  async update(id: number, dispatchDetails: UpdateDispatchDetailInput): Promise<UpdateResultDto> {
    try {
      const newDispatchDetail: DispatchDetail = await this.dispatchDetailsRepository.findOneById(id)
      if (!newDispatchDetail) {
        throw new HttpException(
          {message: 'The dispatch details does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.dispatchDetailsRepository.merge(newDispatchDetail, dispatchDetails)

      const result: UpdateResult = await this.dispatchDetailsRepository.update(
        id,
        newDispatchDetail
      )
      // if (result.affected === 0) {
      //   throw new NotFoundException('dispatchDetails does not exist or could not be modify')
      // }
      return result
    } catch (error) {
      return error
    }
  }

  async findOne(id: number): Promise<DispatchDetail> {
    const result = await this.dispatchDetailsRepository.findOne({
      where: {id_dispatch_detail: id},
    })
    return result
  }

  async findAll(): Promise<DispatchDetail[]> {
    const result = await this.dispatchDetailsRepository.find({})
    return result
  }
}

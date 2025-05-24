import {HttpException, HttpStatus, Injectable, NotFoundException} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {DispatchDetail} from '../entities/dispatch-detail.entity'
import {CreateDispatchDetailInput} from '../dto/create-dispatch-detail.input'
import {UpdateDispatchDetailInput} from '../dto/update-dispatch-detail.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {Mapper} from '@/common/mapper'
import {DispatchDetailInput} from '../dto/dispatch-detail.input'
import {GenericService} from '@/common/services'

@Injectable()
export class DispatchDetailsService extends GenericService<DispatchDetail, DispatchDetailInput> {
  constructor(
    @InjectRepository(DispatchDetail)
    private readonly dispatchDetailsRepository: Repository<DispatchDetail>
  ) {
    super(DispatchDetail, DispatchDetailInput)
  }

  protected getRepository(): Repository<DispatchDetail> {
    return this.dispatchDetailsRepository
  }

  async createDispatchDetail(
    dispatchDetails: CreateDispatchDetailInput
  ): Promise<DispatchDetailInput> {
    try {
      const newDispatchDetail: DispatchDetail = this.getRepository().create(dispatchDetails)

      const result: DispatchDetail = await this.getRepository().save(newDispatchDetail)

      const dispatchDetailDto: DispatchDetailInput = Mapper.create().entityToDto(
        result,
        DispatchDetailInput
      )

      return dispatchDetailDto
    } catch (error) {
      return error
    }
  }

  // async delete(id: number): Promise<UpdateResultDto> {
  //   try {
  //     const result: UpdateResult = await this.getRepository().softDelete({
  //       id_dispatch_detail: id,
  //     })

  //     if (result.affected === 0) {
  //       throw new HttpException(
  //         'dispatch details does not exist or could not be deleted!',
  //         HttpStatus.NOT_FOUND
  //       )
  //     }

  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async restore(id: number): Promise<DispatchDetailInput> {
  //   try {
  //     const result = await this.getRepository().recover({id_dispatch_detail: id})
  //     if (result.delete_at === undefined) {
  //       throw new HttpException(
  //         {message: 'dispatch details does not exist or could not be restored!'},
  //         HttpStatus.NOT_FOUND
  //       )
  //     }

  //     const dispatchDetailDto: DispatchDetailInput = Mapper.create().entityToDto(
  //       result,
  //       DispatchDetailInput
  //     )

  //     return dispatchDetailDto
  //   } catch (error) {
  //     return error
  //   }
  // }

  async update(id: number, dispatchDetails: UpdateDispatchDetailInput): Promise<UpdateResultDto> {
    try {
      const newDispatchDetail: DispatchDetail = await this.getRepository().findOneById(id)
      if (!newDispatchDetail) {
        throw new HttpException(
          {message: 'The dispatch details does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.getRepository().merge(newDispatchDetail, dispatchDetails)

      const result: UpdateResult = await this.getRepository().update(id, newDispatchDetail)

      if (result.affected === 0) {
        throw new NotFoundException('dispatchDetails does not exist or could not be modify')
      }

      return result
    } catch (error) {
      return error
    }
  }

  // async findOne(id: number): Promise<DispatchDetailInput> {
  //   const result: DispatchDetail = await this.getRepository().findOne({
  //     where: {id_dispatch_detail: id},
  //   })

  //   const dispatchDetailDto: DispatchDetailInput = Mapper.create().entityToDto(
  //     result,
  //     DispatchDetailInput
  //   )

  //   return dispatchDetailDto
  // }

  // async findAll(): Promise<DispatchDetailInput[]> {
  //   const result: DispatchDetail[] = await this.getRepository().find({})

  //   const dispatchDetailDto: DispatchDetailInput[] = Mapper.create().convertToListDto(
  //     result,
  //     DispatchDetailInput
  //   )

  //   return dispatchDetailDto
  // }
}

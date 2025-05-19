import {HttpException, HttpStatus, Injectable, NotFoundException} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {MotiveDevolution} from '../entities/motive-devolution.entity'
import {CreateMotiveDevolutionInput} from '../dto/create-motive-devolution.input'
import {UpdateMotiveDevolutionInput} from '../dto/update-motive-devolution.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {MotiveDevolutionInput} from '../dto/motive-devolution.input'
import {Mapper} from '@/common/mapper'
import {GenericService} from '@/common/services'

@Injectable()
export class MotiveDevolutionService extends GenericService<
  MotiveDevolution,
  MotiveDevolutionInput
> {
  constructor(
    @InjectRepository(MotiveDevolution)
    private readonly motiveDevolutionRepository: Repository<MotiveDevolution>
  ) {
    super(MotiveDevolution, MotiveDevolutionInput)
  }

  protected getRepository(): Repository<MotiveDevolution> {
    return this.motiveDevolutionRepository
  }

  async createMotiveDevolution(
    motiveDevolution: CreateMotiveDevolutionInput
  ): Promise<MotiveDevolutionInput> {
    try {
      // const result = await this.findOneByName(motiveDevolution)

      // if (result.length != 0) {
      //   throw new BadRequestException('MotiveDevolution already registered')
      // }
      const newMotiveDevolution: MotiveDevolution = this.getRepository().create(motiveDevolution)

      const results: MotiveDevolution = await this.getRepository().save(newMotiveDevolution)

      const motiveDevolutionDto = Mapper.create().entityToDto(results, MotiveDevolutionInput)

      return motiveDevolutionDto
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      const result: UpdateResult = await this.getRepository().softDelete({
        id_motive_devolution: id,
      })

      if (result.affected === 0) {
        throw new HttpException(
          'MotiveDevolution does not exist or could not be deleted!',
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  // async restore(id: number): Promise<MotiveDevolutionInput> {
  //   try {
  //     const results: MotiveDevolution = await this.getRepository().recover({
  //       id_motive_devolution: id,
  //     })

  //     if (results.delete_at === undefined) {
  //       throw new HttpException(
  //         {message: 'MotiveDevolution does not exist or could not be restored!'},
  //         HttpStatus.NOT_FOUND
  //       )
  //     }
  //     const motiveDevolutionDto: MotiveDevolutionInput = Mapper.create().entityToDto(
  //       results,
  //       MotiveDevolutionInput
  //     )

  //     return motiveDevolutionDto
  //   } catch (error) {
  //     return error
  //   }
  // }

  async update(
    id: number,
    motiveDevolution: UpdateMotiveDevolutionInput
  ): Promise<UpdateResultDto> {
    try {
      const newMotiveDevolution: MotiveDevolution = await this.getRepository().findOneById(id)
      if (!newMotiveDevolution) {
        throw new HttpException(
          {message: 'The motiveDevolution does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.getRepository().merge(newMotiveDevolution, motiveDevolution)

      const result: UpdateResult = await this.getRepository().update(id, newMotiveDevolution)

      if (result.affected === 0) {
        throw new NotFoundException('motiveDevolution does not exist or could not be modify')
      }

      return result
    } catch (error) {
      return error
    }
  }

  // async findOne(id: number): Promise<MotiveDevolutionInput> {
  //   const results = await this.getRepository().findOne({
  //     where: {id_motive_devolution: id},
  //   })

  //   const motiveDevolutionDto = Mapper.create().entityToDto(results, MotiveDevolutionInput)

  //   return motiveDevolutionDto
  // }

  // async findAll(): Promise<MotiveDevolutionInput[]> {
  //   const results: MotiveDevolution[] = await this.getRepository().find({})

  //   const motiveDevolutionDto = Mapper.create().convertToListDto(results, MotiveDevolutionInput)

  //   return motiveDevolutionDto
  // }
}

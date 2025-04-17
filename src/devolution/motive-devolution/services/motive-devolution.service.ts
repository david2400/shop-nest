import {HttpException, HttpStatus, Injectable} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {MotiveDevolution} from '../entities/motive-devolution.entity'
import {CreateMotiveDevolutionInput} from '../dto/create-motive-devolution.input'
import {UpdateMotiveDevolutionInput} from '../dto/update-motive-devolution.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Injectable()
export class MotiveDevolutionService {
  constructor(
    @InjectRepository(MotiveDevolution)
    private readonly motiveDevolutionRepository: Repository<MotiveDevolution>
  ) {}

  async createMotiveDevolution(
    motiveDevolution: CreateMotiveDevolutionInput
  ): Promise<MotiveDevolution> {
    try {
      // const result = await this.findOneByName(motiveDevolution)

      // if (result.length != 0) {
      //   throw new BadRequestException('MotiveDevolution already registered')
      // }
      const newMotiveDevolution: MotiveDevolution =
        this.motiveDevolutionRepository.create(motiveDevolution)

      const results: MotiveDevolution =
        await this.motiveDevolutionRepository.save(newMotiveDevolution)

      return results
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      const result: UpdateResult = await this.motiveDevolutionRepository.softDelete({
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

  async restore(id: number): Promise<MotiveDevolution> {
    try {
      const result = await this.motiveDevolutionRepository.recover({id_motive_devolution: id})
      if (result.delete_at === undefined) {
        throw new HttpException(
          {message: 'MotiveDevolution does not exist or could not be restored!'},
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  async update(
    id: number,
    motiveDevolution: UpdateMotiveDevolutionInput
  ): Promise<UpdateResultDto> {
    try {
      const newMotiveDevolution: MotiveDevolution =
        await this.motiveDevolutionRepository.findOneById(id)
      if (!newMotiveDevolution) {
        throw new HttpException(
          {message: 'The motiveDevolution does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.motiveDevolutionRepository.merge(newMotiveDevolution, motiveDevolution)

      const result: UpdateResult = await this.motiveDevolutionRepository.update(
        id,
        newMotiveDevolution
      )
      // if (result.affected === 0) {
      //   throw new NotFoundException('motiveDevolution does not exist or could not be modify')
      // }
      return result
    } catch (error) {
      return error
    }
  }

  async findOne(id: number): Promise<MotiveDevolution> {
    const result = await this.motiveDevolutionRepository.findOne({
      where: {id_motive_devolution: id},
    })
    return result
  }

  async findAll(): Promise<MotiveDevolution[]> {
    const result = await this.motiveDevolutionRepository.find({})
    return result
  }
}

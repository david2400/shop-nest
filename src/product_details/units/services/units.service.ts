import {HttpException, HttpStatus, Injectable, NotFoundException} from '@nestjs/common'
import {CreateUnitInput} from '../dto/create-unit.input'
import {UpdateUnitInput} from '../dto/update-unit.input'
import {Unit} from '../entities/unit.entity'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {UnitInput} from '../dto/unit.input'
import {Mapper} from '@/common/mapper'
import {GenericService} from '@/common/services'

@Injectable()
export class UnitsService extends GenericService<Unit, UnitInput> {
  constructor(
    @InjectRepository(Unit)
    private readonly unitRepository: Repository<Unit>
  ) {
    super(Unit, UnitInput)
  }

  protected getRepository(): Repository<Unit> {
    return this.unitRepository
  }

  async create(unit: CreateUnitInput): Promise<UnitInput> {
    try {
      const newUnit: Unit = this.getRepository().create(unit)

      const results: Unit = await this.getRepository().save(newUnit)

      const unitDto: UnitInput = Mapper.create().entityToDto(results, UnitInput)

      return unitDto
    } catch (error) {
      return error
    }
  }

  async update(id: number, unit: UpdateUnitInput): Promise<UpdateResultDto> {
    try {
      const newBrand: Unit = await this.getRepository().findOneById(id)
      if (!newBrand) {
        throw new HttpException(
          {message: 'The brand does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.getRepository().merge(newBrand, unit)

      const result: UpdateResult = await this.getRepository().update(id, newBrand)

      if (result.affected === 0) {
        throw new NotFoundException('brand does not exist or could not be modify')
      }

      return result
    } catch (error) {
      return error
    }
  }

  // async delete(id: number): Promise<UpdateResultDto> {
  //   try {
  //     const result: UpdateResult = await this.getRepository().softDelete({id_unit: id})

  //     if (result.affected === 0) {
  //       throw new HttpException(
  //         'Unit does not exist or could not be deleted!',
  //         HttpStatus.NOT_FOUND
  //       )
  //     }
  //     // const newResult = Mapper.create().entityToDto(result, UpdateResultDto)
  //     console.log(result)
  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async restore(id: number): Promise<UnitInput> {
  //   try {
  //     const result = await this.getRepository().recover({id_unit: id})

  //     if (result.delete_at === undefined) {
  //       throw new HttpException(
  //         {message: 'Unit does not exist or could not be restored!'},
  //         HttpStatus.NOT_FOUND
  //       )
  //     }

  //     const unitDto: UnitInput = Mapper.create().entityToDto(result, UnitInput)
  //     console.log(unitDto)
  //     return unitDto
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async findAll(): Promise<UnitInput[]> {
  //   const result: Unit[] = await this.getRepository().find({})

  //   const unitListDto: UnitInput[] = Mapper.create().convertToListDto(result, UnitInput)

  //   return unitListDto
  // }

  // async findOne(id: number): Promise<UnitInput> {
  //   const result: Unit = await this.getRepository().findOne({
  //     where: {id_unit: id},
  //   })
  //   const unitDto: UnitInput = Mapper.create().entityToDto(result, UnitInput)

  //   return unitDto
  // }
}

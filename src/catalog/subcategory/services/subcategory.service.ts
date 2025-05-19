import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {Subcategory} from '../entities/subcategory.entity'
import {CreateSubcategoryInput} from '../dto/create-subcategory.input'
import {UpdateSubcategoryInput} from '../dto/update-subcategory.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {Mapper} from '@/common/mapper'
import {SubcategoryInput} from '../dto/subcategory.input'
import {GenericService} from '@/common/services'
// import {CategoryService} from '@modules/catalog/category/services/category.service'

@Injectable()
export class SubcategoryService extends GenericService<Subcategory, SubcategoryInput> {
  constructor(
    @InjectRepository(Subcategory)
    private readonly subcategoryRepository: Repository<Subcategory>
    // private readonly categoryService: CategoryService
  ) {
    super(Subcategory, SubcategoryInput)
  }

  protected getRepository(): Repository<Subcategory> {
    return this.subcategoryRepository
  }

  async createSubcategory(subcategory: CreateSubcategoryInput): Promise<SubcategoryInput> {
    try {
      const newSubcategory: Subcategory = this.getRepository().create(subcategory)

      const results: Subcategory = await this.getRepository().save(newSubcategory)

      const subcategoryDto = Mapper.create().entityToDto(results, SubcategoryInput)

      return subcategoryDto
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      const result: UpdateResult = await this.getRepository().softDelete({id_subcategory: id})

      if (result.affected === 0) {
        throw new BadRequestException('subcategory does not exist or could not be deleted')
      }
      return result
    } catch (error) {
      return error
    }
  }

  // async restore(id: number): Promise<Subcategory> {
  //   try {
  //     const result: Subcategory = await this.getRepository().recover({id_subcategory: id})
  //     if (result.delete_at === undefined) {
  //       throw new NotFoundException('subcategory does not exist or could not be restored')
  //     }
  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  async update(id: number, subcategory: UpdateSubcategoryInput): Promise<UpdateResultDto> {
    try {
      const newSubcategory: Subcategory = await this.getRepository().findOneById(id)
      if (!newSubcategory) {
        throw new HttpException(
          {message: 'The subcategory does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.getRepository().merge(newSubcategory, subcategory)

      const result: UpdateResult = await this.getRepository().update(id, newSubcategory)

      if (result.affected === 0) {
        throw new NotFoundException('subcategory does not exist or could not be modify')
      }

      return result
    } catch (error) {
      return error
    }
  }

  async findOneByName(subcategory: any): Promise<SubcategoryInput[]> {
    try {
      const result: Subcategory[] = await this.getRepository().find({
        where: {name: subcategory.name},
      })

      const subcategoryDto: SubcategoryInput[] = Mapper.create().convertToListDto(
        result,
        SubcategoryInput
      )

      return subcategoryDto
    } catch (error) {
      return error
    }
  }

  // async findOne(id: number): Promise<SubcategoryInput> {
  //   try {
  //     const result: Subcategory = await this.getRepository().findOne({
  //       where: {id_subcategory: id},
  //     })

  //     const subcategoryDto: SubcategoryInput = Mapper.create().entityToDto(result, SubcategoryInput)

  //     return subcategoryDto
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async findAll(): Promise<SubcategoryInput[]> {
  //   try {
  //     const result: Subcategory[] = await this.getRepository().find({})

  //     const subcategoryDto: SubcategoryInput[] = Mapper.create().convertToListDto(
  //       result,
  //       SubcategoryInput
  //     )

  //     return subcategoryDto
  //   } catch (error) {
  //     return error
  //   }
  // }
}

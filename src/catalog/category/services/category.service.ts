import {HttpException, HttpStatus, Injectable, NotFoundException} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {CreateCategoryInput} from '../dto/create-category.input'
import {UpdateCategoryInput} from '../dto/update-category.input'
import {Category} from '@modules/catalog/category/entities/category.entity'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {CategoryInput} from '../dto/category.input'
import {Mapper} from '@/common/mapper'
import {GenericService} from '@/common/services'

@Injectable()
export class CategoryService extends GenericService<Category, CategoryInput> {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>
  ) {
    super(Category, CategoryInput) // ✅ MUST call super()
  }

  protected getRepository(): Repository<Category> {
    return this.categoryRepository
  }

  async create(category: CreateCategoryInput): Promise<CategoryInput> {
    try {
      const newCategory: Category = this.getRepository().create(category)

      const result: Category = await this.getRepository().save(newCategory)

      const categoryDto: CategoryInput = Mapper.create().entityToDto(result, CategoryInput)

      return categoryDto
    } catch (error) {
      return error
    }
  }

  // async delete(id: number): Promise<UpdateResultDto> {
  //   try {
  //     const result: UpdateResult = await this.getRepository().softDelete({id_category: id})

  //     if (result.affected === 0) {
  //       throw new NotFoundException('subcategory does not exist or could not be deleted')
  //     }

  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async restore(id: number): Promise<CategoryInput> {
  //   try {
  //     const result: Category = await this.getRepository().recover({id_category: id})

  //     if (result.delete_at === undefined) {
  //       throw new NotFoundException('subcategory does not exist or could not be restored')
  //     }
  //     const categoryDto: CategoryInput = Mapper.create().entityToDto(result, CategoryInput)

  //     return categoryDto
  //   } catch (error) {
  //     return error
  //   }
  // }

  async update(id: number, category: UpdateCategoryInput): Promise<UpdateResultDto> {
    try {
      const newCategory: Category = await this.getRepository().findOneById(id)
      if (!newCategory) {
        throw new HttpException(
          {message: 'The category does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.getRepository().merge(newCategory, category)

      const result: UpdateResult = await this.getRepository().update(id, newCategory)

      if (result.affected === 0) {
        throw new NotFoundException('subcategory does not exist or could not be modify')
      }

      return result
    } catch (error) {
      return error
    }
  }

  async findOneByName(category: CreateCategoryInput): Promise<CategoryInput[]> {
    try {
      const result: Category[] = await this.getRepository().find({
        where: {name: category.name},
      })

      const categoryDto: CategoryInput[] = Mapper.create().convertToListDto(result, CategoryInput)

      return categoryDto
    } catch (error) {
      return error
    }
  }

  // async findOne(id: number): Promise<CategoryInput> {
  //   try {
  //     const result: Category = await this.getRepository().findOne({
  //       where: {id_category: id},
  //     })

  //     const categoryDto: CategoryInput = Mapper.create().entityToDto(result, CategoryInput)

  //     return categoryDto
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async findAll(): Promise<CategoryInput[]> {
  //   try {
  //     const result: Category[] = await this.getRepository().find({})
  //     const categoryDto: CategoryInput[] = Mapper.create().convertToListDto(result, CategoryInput)

  //     return categoryDto
  //   } catch (error) {
  //     return error
  //   }
  // }
}

import {HttpException, HttpStatus, Injectable, NotFoundException} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {CreateCategoryInput} from '../dto/create-category.input'
import {UpdateCategoryInput} from '../dto/update-category.input'
import {Category} from '@modules/catalog/category/entities/category.entity'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>
  ) {}
  async create(category: CreateCategoryInput) {
    try {
      // const result = await this.findOneByName(category)

      // if (result.length != 0) {
      //   throw new BadRequestException('Category already registered')
      // }
      const newCategory: Category = this.categoryRepository.create(category)

      const results: Category = await this.categoryRepository.save(newCategory)

      return results
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      const result: UpdateResult = await this.categoryRepository.softDelete({id_category: id})
      if (result.affected === 0) {
        throw new NotFoundException('subcategory does not exist or could not be deleted')
      }
      return result
    } catch (error) {
      return error
    }
  }

  async restore(id: number) {
    try {
      const result: Category = await this.categoryRepository.recover({id_category: id})
      if (result.delete_at === undefined) {
        throw new NotFoundException('subcategory does not exist or could not be restored')
      }
      return result
    } catch (error) {
      return error
    }
  }

  async update(id: number, category: UpdateCategoryInput): Promise<UpdateResultDto> {
    try {
      const newCategory: Category = await this.categoryRepository.findOneById(id)
      if (!newCategory) {
        throw new HttpException(
          {message: 'The category does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.categoryRepository.merge(newCategory, category)

      const result: UpdateResult = await this.categoryRepository.update(id, newCategory)

      // if (result.affected === 0) {
      //   throw new NotFoundException('subcategory does not exist or could not be modify')
      // }

      return result
    } catch (error) {
      return error
    }
  }

  async findOneByName(category: CreateCategoryInput): Promise<any[]> {
    try {
      const result = await this.categoryRepository.find({
        where: {name: category.name},
      })
      return result
    } catch (error) {
      return error
    }
  }

  async findOne(id: number): Promise<Category> {
    try {
      const result = await this.categoryRepository.findOne({
        where: {id_category: id},
      })
      return result
    } catch (error) {
      return error
    }
  }

  async findAll(): Promise<Category[]> {
    try {
      const result = await this.categoryRepository.find({})
      return result
    } catch (error) {
      return error
    }
  }
}

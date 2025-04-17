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
// import {CategoryService} from '@modules/catalog/category/services/category.service'

@Injectable()
export class SubcategoryService {
  constructor(
    @InjectRepository(Subcategory)
    private readonly subcategoryRepository: Repository<Subcategory>
    // private readonly categoryService: CategoryService
  ) {}

  async createSubcategory(subcategory: CreateSubcategoryInput): Promise<Subcategory> {
    try {
      // const result = await this.findOneByName(subcategory)
      // if (result.length != 0) {
      //   throw new BadRequestException('Subcategory already registered')
      // }
      const newSubcategory: Subcategory = this.subcategoryRepository.create(subcategory)

      const results: Subcategory = await this.subcategoryRepository.save(newSubcategory)

      return results
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      const result: UpdateResult = await this.subcategoryRepository.softDelete({id_subcategory: id})

      if (result.affected === 0) {
        throw new BadRequestException('subcategory does not exist or could not be deleted')
      }
      return result
    } catch (error) {
      return error
    }
  }

  async restore(id: number) {
    try {
      const result: Subcategory = await this.subcategoryRepository.recover({id_subcategory: id})
      if (result.delete_at === undefined) {
        throw new NotFoundException('subcategory does not exist or could not be restored')
      }
      return result
    } catch (error) {
      return error
    }
  }

  async update(id: number, subcategory: UpdateSubcategoryInput): Promise<UpdateResultDto> {
    try {
      const newSubcategory: Subcategory = await this.subcategoryRepository.findOneById(id)
      if (!newSubcategory) {
        throw new HttpException(
          {message: 'The subcategory does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.subcategoryRepository.merge(newSubcategory, subcategory)

      const result: UpdateResult = await this.subcategoryRepository.update(id, newSubcategory)

      // if (result.affected === 0) {
      //   throw new NotFoundException('subcategory does not exist or could not be modify')
      // }

      return result
    } catch (error) {
      return error
    }
  }

  async findOneByName(subcategory: any): Promise<Subcategory[]> {
    try {
      const result: Subcategory[] = await this.subcategoryRepository.find({
        where: {name: subcategory.name},
      })
      return result
    } catch (error) {
      return error
    }
  }

  async findOne(id: number) {
    try {
      const result = await this.subcategoryRepository.findOne({
        where: {id_subcategory: id},
      })
      return result
    } catch (error) {
      return error
    }
  }

  async findAll() {
    try {
      const result = await this.subcategoryRepository.find({})
      return result
    } catch (error) {
      return error
    }
  }
}

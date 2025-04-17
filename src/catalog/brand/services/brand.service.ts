import {HttpException, HttpStatus, Injectable} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {Brand} from '@modules/catalog/brand/entities/brand.entity'
import {CreateBrandInput} from '@modules/catalog/brand/dto/create-brand.input'
import {UpdateBrandInput} from '@modules/catalog/brand/dto/update-brand.input'
import {Mapper} from '@/common/mapper'
import {BrandInput} from '../dto/brand.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Injectable()
export class BrandService {
  constructor(
    @InjectRepository(Brand)
    private readonly brandRepository: Repository<Brand>
  ) {}

  async createBrand(brand: CreateBrandInput): Promise<BrandInput> {
    try {
      const newBrand: Brand = this.brandRepository.create(brand)

      const results: Brand = await this.brandRepository.save(newBrand)
      const brandDto = Mapper.create().entityToDto(results, BrandInput)

      return brandDto
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      const result: UpdateResult = await this.brandRepository.softDelete({id_brand: id})

      if (result.affected === 0) {
        throw new HttpException(
          'Brand does not exist or could not be deleted!',
          HttpStatus.NOT_FOUND
        )
      }
      // const newResult = Mapper.create().entityToDto(result, UpdateResultDto)
      console.log(result)
      return result
    } catch (error) {
      return error
    }
  }

  async restore(id: number): Promise<BrandInput> {
    try {
      const result = await this.brandRepository.recover({id_brand: id})
      if (result.delete_at === undefined) {
        throw new HttpException(
          {message: 'Brand does not exist or could not be restored!'},
          HttpStatus.NOT_FOUND
        )
      }
      const brandDto = Mapper.create().entityToDto(result, BrandInput)
      console.log(brandDto)
      return brandDto
    } catch (error) {
      return error
    }
  }

  async update(id: number, brand: UpdateBrandInput): Promise<UpdateResultDto> {
    try {
      const newBrand: Brand = await this.brandRepository.findOneById(id)
      if (!newBrand) {
        throw new HttpException(
          {message: 'The brand does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.brandRepository.merge(newBrand, brand)

      const result: UpdateResult = await this.brandRepository.update(id, newBrand)
      // if (result.affected === 0) {
      //   throw new NotFoundException('brand does not exist or could not be modify')
      // }
      return result
    } catch (error) {
      return error
    }
  }

  async findOneByName(brand: any): Promise<Brand[]> {
    try {
      const result = await this.brandRepository.find({
        where: {name: brand.name},
      })
      return result
    } catch (error) {
      return error
    }
  }

  async findOne(id: number): Promise<Brand> {
    const result = await this.brandRepository.findOne({
      where: {id_brand: id},
    })
    return result
  }

  async findAll(): Promise<Brand[]> {
    const result = await this.brandRepository.find({})
    return result
  }
}

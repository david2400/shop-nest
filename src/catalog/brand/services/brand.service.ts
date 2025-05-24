import {HttpException, HttpStatus, Injectable, NotFoundException} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {Brand} from '@modules/catalog/brand/entities/brand.entity'
import {CreateBrandInput} from '@modules/catalog/brand/dto/create-brand.input'
import {UpdateBrandInput} from '@modules/catalog/brand/dto/update-brand.input'
import {Mapper} from '@/common/mapper'
import {BrandInput} from '../dto/brand.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {GenericService} from '@/common/services'

@Injectable()
export class BrandService extends GenericService<Brand, BrandInput> {
  constructor(
    @InjectRepository(Brand)
    private readonly brandRepository: Repository<Brand>
  ) {
    super(Brand, BrandInput) // ✅ MUST call super()
  }

  protected getRepository(): Repository<Brand> {
    return this.brandRepository
  }

  async createBrand(brand: CreateBrandInput): Promise<BrandInput> {
    try {
      const newBrand: Brand = this.getRepository().create(brand)

      const results: Brand = await this.getRepository().save(newBrand)

      const brandDto: BrandInput = Mapper.create().entityToDto(results, BrandInput)

      return brandDto
    } catch (error) {
      return error
    }
  }

  // async delete(id: number): Promise<UpdateResultDto> {
  //   try {
  //     const result: UpdateResult = await this.getRepository().softDelete({id_brand: id})

  //     if (result.affected === 0) {
  //       throw new HttpException(
  //         'Brand does not exist or could not be deleted!',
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

  // async restore(id: number): Promise<BrandInput> {
  //   try {
  //     const result = await this.getRepository().recover({id_brand: id})
  //     if (result.delete_at === undefined) {
  //       throw new HttpException(
  //         {message: 'Brand does not exist or could not be restored!'},
  //         HttpStatus.NOT_FOUND
  //       )
  //     }
  //     const brandDto: BrandInput = Mapper.create().entityToDto(result, BrandInput)
  //     console.log(brandDto)
  //     return brandDto
  //   } catch (error) {
  //     return error
  //   }
  // }

  async update(id: number, brand: UpdateBrandInput): Promise<UpdateResultDto> {
    try {
      const newBrand: Brand = await this.getRepository().findOneById(id)
      if (!newBrand) {
        throw new HttpException(
          {message: 'The brand does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.getRepository().merge(newBrand, brand)

      const result: UpdateResult = await this.getRepository().update(id, newBrand)

      if (result.affected === 0) {
        throw new NotFoundException('brand does not exist or could not be modify')
      }

      return result
    } catch (error) {
      return error
    }
  }

  async findOneByName(brand: any): Promise<BrandInput[]> {
    try {
      const result: Brand[] = await this.getRepository().find({
        where: {name: brand.name},
      })
      const brandDto: BrandInput[] = Mapper.create().convertToListDto(result, BrandInput)

      return brandDto
    } catch (error) {
      return error
    }
  }

  // async findOne(id: number): Promise<BrandInput> {
  //   const result: Brand = await this.getRepository().findOne({
  //     where: {id_brand: id},
  //   })
  //   const brandDto: BrandInput = Mapper.create().entityToDto(result, BrandInput)

  //   return brandDto
  // }

  // async findAll(): Promise<BrandInput[]> {
  //   const result = await this.getRepository().find({})

  //   const brandListDto: BrandInput[] = Mapper.create().convertToListDto(result, BrandInput)

  //   return brandListDto
  // }
}

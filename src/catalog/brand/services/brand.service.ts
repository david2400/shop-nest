import {HttpException, HttpStatus, Injectable} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {Brand} from '@modules/catalog/brand/entities/brand.entity'
import {CreateBrandInput} from '@modules/catalog/brand/dto/create-brand.input'
import {UpdateBrandInput} from '@modules/catalog/brand/dto/update-brand.input'

@Injectable()
export class BrandService {
  constructor(
    @InjectRepository(Brand)
    private readonly brandRepository: Repository<Brand>
  ) {}

  // async createBrand(brand: CreateBrandInput): Promise<InsertResult> {
  //   try {
  //     console.log(brand)
  //     const newBrand: Brand = this.brandRepository.create(brand)

  //     console.log(newBrand)
  //     const result: InsertResult = await this.brandRepository.upsert(newBrand, {
  //       conflictPaths: {
  //         name: true,
  //       },
  //     })
  //     console.log(result)
  //     if (result.raw.affectedRows === 0) {
  //       throw new ConflictException('Brand with the same name already exists')
  //     }

  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  async createBrand(brand: CreateBrandInput): Promise<Brand> {
    try {
      // const result = await this.findOneByName(brand)

      // if (result.length != 0) {
      //   throw new BadRequestException('Brand already registered')
      // }
      const newBrand: Brand = this.brandRepository.create(brand)

      const results: Brand = await this.brandRepository.save(newBrand)

      return results
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResult> {
    try {
      const result: UpdateResult = await this.brandRepository.softDelete({id_brand: id})

      if (result.affected === 0) {
        throw new HttpException(
          'Brand does not exist or could not be deleted!',
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  async restore(id: number): Promise<Brand> {
    try {
      const result = await this.brandRepository.recover({id_brand: id})
      if (result.delete_at === undefined) {
        throw new HttpException(
          {message: 'Brand does not exist or could not be restored!'},
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  async update(id: number, brand: UpdateBrandInput): Promise<UpdateResult> {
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

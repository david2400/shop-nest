import {HttpException, HttpStatus, Injectable, NotFoundException} from '@nestjs/common'
import {CreateTypeProductInput} from '../dto/create-type-product.input'
import {UpdateTypeProductInput} from '../dto/update-type-product.input'
import {InjectRepository} from '@nestjs/typeorm'
import {TypeProduct} from '../entities/type-product.entity'
import {Repository, UpdateResult} from 'typeorm'
import {TypeProductInput} from '../dto/type-product.input'
import {Mapper} from '@/common/mapper'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {GenericService} from '@/common/services'

@Injectable()
export class TypeProductService extends GenericService<TypeProduct, TypeProductInput> {
  constructor(
    @InjectRepository(TypeProduct)
    private readonly typeProductRepository: Repository<TypeProduct>
  ) {
    super(TypeProduct, TypeProductInput)
  }

  protected getRepository(): Repository<TypeProduct> {
    return this.typeProductRepository
  }

  async createTypeProduct(typeProduct: CreateTypeProductInput): Promise<TypeProductInput> {
    try {
      const newTypeProduct: TypeProduct = this.getRepository().create(typeProduct)

      const results: TypeProduct = await this.getRepository().save(newTypeProduct)

      const typeProductDto: TypeProductInput = Mapper.create().entityToDto(
        results,
        TypeProductInput
      )

      return typeProductDto
    } catch (error) {
      return error
    }
  }

  async updateTypeProduct(
    id: number,
    typeProduct: UpdateTypeProductInput
  ): Promise<UpdateResultDto> {
    try {
      const newTypeProduct: TypeProduct = await this.getRepository().findOneById(id)
      if (!newTypeProduct) {
        throw new HttpException(
          {message: 'The type product does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.getRepository().merge(newTypeProduct, typeProduct)

      const result: UpdateResult = await this.getRepository().update(id, newTypeProduct)

      if (result.affected === 0) {
        throw new NotFoundException('type product does not exist or could not be modify')
      }

      return result
    } catch (error) {
      return error
    }
  }

  // async deleteTypeProduct(id: number): Promise<UpdateResultDto> {
  //   try {
  //     const result: UpdateResult = await this.getRepository().softDelete({
  //       id_type_product: id,
  //     })

  //     if (result.affected === 0) {
  //       throw new HttpException(
  //         'type product  does not exist or could not be deleted!',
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

  // async restoreTypeProduct(id: number): Promise<TypeProductInput> {
  //   try {
  //     const result: TypeProduct = await this.getRepository().recover({id_type_product: id})

  //     if (result.delete_at === undefined) {
  //       throw new HttpException(
  //         {message: 'type product  does not exist or could not be restored!'},
  //         HttpStatus.NOT_FOUND
  //       )
  //     }

  //     const typeProductDto: TypeProductInput = Mapper.create().entityToDto(result, TypeProductInput)
  //     console.log(typeProductDto)
  //     return typeProductDto
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async findAllTypeProduct(): Promise<TypeProductInput[]> {
  //   const result: TypeProduct[] = await this.getRepository().find({})

  //   const typeProductListDto: TypeProductInput[] = Mapper.create().convertToListDto(
  //     result,
  //     TypeProductInput
  //   )

  //   return typeProductListDto
  // }

  // async findOneTypeProduct(id: number): Promise<TypeProductInput> {
  //   const result: TypeProduct = await this.getRepository().findOne({
  //     where: {id_type_product: id},
  //   })
  //   const typeProductDto: TypeProductInput = Mapper.create().entityToDto(result, TypeProductInput)

  //   return typeProductDto
  // }
}

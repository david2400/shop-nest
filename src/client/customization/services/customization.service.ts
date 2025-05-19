import {HttpException, HttpStatus, Injectable} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository} from 'typeorm'
// import {CreateCustomizationInput} from './dto/create-customization.input'
// import {UpdateCustomizationInput} from './dto/update-customization.input'
import {Customization} from '../entities/customization.entity'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {CustomizationInput} from '../dto/customization.input'
// import {Mapper} from '@/common/mapper'
import {GenericService} from '@/common/services'

@Injectable()
export class CustomizationService extends GenericService<Customization, CustomizationInput> {
  constructor(
    @InjectRepository(Customization)
    private readonly customizationRepository: Repository<Customization>
    // private productService: ProductService
  ) {
    super(Customization, CustomizationInput)
  }

  protected getRepository(): Repository<Customization> {
    return this.customizationRepository
  }

  // async create(customization: CreateCustomizationInput): Promise<any> {
  //   const newCustomization = this.getRepository().create(customization)

  //   const products = await this.productService.findByIds(customization.customization_product)
  //   if (products.length == 0 || products.length < customization.customization_product.length) {
  //     throw new HttpException({message: 'The product are not exist!'}, HttpStatus.NOT_FOUND)
  //   }
  //   newCustomization.customization_product = products

  //   this.getRepository().merge(newCustomization, customization)

  //   const results = await this.getRepository().save(newCustomization)

  //   return results
  // }

  async delete(id: number): Promise<UpdateResultDto> {
    const result = await this.getRepository().softDelete({id_customization: id})

    if (result.affected === 0) {
      throw new HttpException(
        {message: 'The customization does not exist or could not be deleted!'},
        HttpStatus.NOT_FOUND
      )
    }
    return result
  }

  // async restore(id: number): Promise<CustomizationInput> {
  //   const result = await this.getRepository().recover({id_customization: id})
  //   if (result.delete_at === undefined) {
  //     throw new HttpException(
  //       {message: 'The customization does not exist or could not be restored!'},
  //       HttpStatus.NOT_FOUND
  //     )
  //   }

  //   const custumizationDto: CustomizationInput = Mapper.create().entityToDto(
  //     result,
  //     CustomizationInput
  //   )
  //   return custumizationDto
  // }

  // async update(id: number, customization: UpdateCustomizationInput): Promise<any> {
  //   const newCustomization = await this.findOne(id)

  //   if (!newCustomization) {
  //     throw new HttpException(
  //       {message: 'The customization does not exist or could not be modify!'},
  //       HttpStatus.NOT_FOUND
  //     )
  //   }

  //   if (customization.customization_product) {
  //     const products = await this.productService.findByIds(customization.customization_product)
  //     if (products.length == 0 || products.length < customization.customization_product.length) {
  //       throw new HttpException({message: 'The product are not exist!'}, HttpStatus.NOT_FOUND)
  //     }
  //     newCustomization.customization_product = products
  //   }

  //   this.getRepository().merge(newCustomization, customization)

  //   const result = await this.getRepository().save(newCustomization)

  //   return result
  // }

  // async findOneByClient(customization: any): Promise<Customization[]> {
  //   const result = await this.getRepository().find({
  //     where: {client: {id: customization.Client}},
  //   })
  //   return result
  // }

  // async findOne(id: number): Promise<CustomizationInput> {
  //   const result = await this.getRepository().findOne({
  //     where: {id_customization: id},
  //   })
  //   const custumizationDto: CustomizationInput = Mapper.create().entityToDto(
  //     result,
  //     CustomizationInput
  //   )
  //   return custumizationDto
  // }

  // async findAll(): Promise<CustomizationInput[]> {
  //   const result = await this.getRepository().find({withDeleted: true})

  //   const custumizationDto: CustomizationInput[] = Mapper.create().convertToListDto(
  //     result,
  //     CustomizationInput
  //   )
  //   return custumizationDto
  // }
}

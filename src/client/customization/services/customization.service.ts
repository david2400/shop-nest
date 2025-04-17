import {HttpException, HttpStatus, Injectable} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository} from 'typeorm'
// import {CreateCustomizationInput} from './dto/create-customization.input'
// import {UpdateCustomizationInput} from './dto/update-customization.input'
import {Customization} from '../entities/customization.entity'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Injectable()
export class CustomizationService {
  constructor(
    @InjectRepository(Customization)
    private readonly customizationRepository: Repository<Customization>
    // private productService: ProductService
  ) {}

  // async create(customization: CreateCustomizationInput): Promise<any> {
  //   const newCustomization = this.customizationRepository.create(customization)

  //   const products = await this.productService.findByIds(customization.customization_product)
  //   if (products.length == 0 || products.length < customization.customization_product.length) {
  //     throw new HttpException({message: 'The product are not exist!'}, HttpStatus.NOT_FOUND)
  //   }
  //   newCustomization.customization_product = products

  //   this.customizationRepository.merge(newCustomization, customization)

  //   const results = await this.customizationRepository.save(newCustomization)

  //   return results
  // }

  async delete(id: number): Promise<UpdateResultDto> {
    const result = await this.customizationRepository.softDelete({id_customization: id})

    if (result.affected === 0) {
      throw new HttpException(
        {message: 'The customization does not exist or could not be deleted!'},
        HttpStatus.NOT_FOUND
      )
    }
    return result
  }

  async restore(id: number) {
    const result = await this.customizationRepository.recover({id_customization: id})
    if (result.delete_at === undefined) {
      throw new HttpException(
        {message: 'The customization does not exist or could not be restored!'},
        HttpStatus.NOT_FOUND
      )
    }
    return result
  }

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

  //   this.customizationRepository.merge(newCustomization, customization)

  //   const result = await this.customizationRepository.save(newCustomization)

  //   return result
  // }

  // async findOneByClient(customization: any): Promise<Customization[]> {
  //   const result = await this.customizationRepository.find({
  //     where: {client: {id: customization.Client}},
  //   })
  //   return result
  // }

  async findOne(id: number): Promise<Customization> {
    const result = await this.customizationRepository.findOne({
      where: {id_customization: id},
    })
    return result
  }

  async findAll(): Promise<Customization[]> {
    const result = await this.customizationRepository.find({withDeleted: true})
    return result
  }
}

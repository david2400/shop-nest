import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import {Repository, UpdateResult} from 'typeorm'
import {InjectRepository} from '@nestjs/typeorm'
import {Product} from '../entities/product.entity'
import {CreateProductInput} from '../dto/create-product.input'
import {UpdateProductInput} from '../dto/update-product.input'
import {IPaginationOptions, paginate, Pagination} from 'nestjs-typeorm-paginate'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>
  ) {}

  async createProduct(product: CreateProductInput): Promise<any> {
    try {
      const result = await this.findOneByName(product)
      if (result.length != 0) {
        throw new BadRequestException('Product already registered')
      }
      const newProduct = this.productRepository.create(product)

      const results = await this.productRepository.save(newProduct)

      return results
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      const result: UpdateResult = await this.productRepository.softDelete({id_product: id})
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
      const result = await this.productRepository.recover({id_product: id})
      if (result.delete_at === undefined) {
        throw new NotFoundException('subcategory does not exist or could not be restored')
      }
      return result
    } catch (error) {
      return error
    }
  }

  async update(id: number, product: UpdateProductInput): Promise<UpdateResultDto> {
    try {
      const newProduct: Product = await this.productRepository.findOneById(id)

      if (!newProduct) {
        throw new HttpException(
          {message: 'The subcategory does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.productRepository.merge(newProduct, product)

      const result: UpdateResult = await this.productRepository.update(id, newProduct)

      if (result.affected === 0) {
        throw new NotFoundException('product does not exist or could not be modify')
      }

      return result
    } catch (error) {
      return error
    }
  }

  async findOneByName(product: any): Promise<any[]> {
    try {
      const result = await this.productRepository.find({
        where: {name: product.name},
      })
      return result
    } catch (error) {
      return error
    }
  }

  async findOne(id: number) {
    try {
      const result = await this.productRepository.findOne({
        where: {id_product: id},
      })
      return result
    } catch (error) {
      return error
    }
  }

  async findAll(options: IPaginationOptions): Promise<Pagination<Product>> {
    try {
      const queryBuilder = this.productRepository.createQueryBuilder()

      return paginate<Product>(queryBuilder, options)
    } catch (error) {
      return error
    }
  }
}

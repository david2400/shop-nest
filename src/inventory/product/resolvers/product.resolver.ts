import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {ProductService} from '../services/product.service'
import {Product} from '../entities/product.entity'
import {CreateProductInput} from '../dto/create-product.input'
import {UpdateProductInput} from '../dto/update-product.input'
// import {Pagination} from 'nestjs-typeorm-paginate'
// import {DefaultValuePipe, ParseIntPipe} from '@nestjs/common'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => Product)
export class ProductResolver {
  constructor(private readonly productService: ProductService) {}

  @Mutation(() => Product)
  async createProduct(@Args('product') createProductInput: CreateProductInput) {
    return await this.productService.createProduct(createProductInput)
  }

  // @Query(() => [Product])
  // async findAllProduct(
  //   @Args('page', {type: () => Int}, new DefaultValuePipe(1), ParseIntPipe) page: number,
  //   @Args('limit', {type: () => Int}, new DefaultValuePipe(10), ParseIntPipe) limit: number
  // ): Promise<Pagination<Product>> {
  //   limit = limit > 100 ? 100 : limit
  //   return await this.productService.findAll({
  //     page,
  //     limit,
  //     // route: 'http://cats.com/cats',
  //   })
  // }

  @Query(() => Product)
  async findOneProduct(@Args('id', {type: () => Int}) id: number) {
    return await this.productService.findOne(id)
  }

  @Mutation(() => UpdateResultDto)
  async updateProduct(
    @Args('product') updateProductInput: UpdateProductInput
  ): Promise<UpdateResultDto> {
    return await this.productService.update(updateProductInput.id_product, updateProductInput)
  }

  @Mutation(() => UpdateResultDto)
  async removeProduct(@Args('id', {type: () => Int}) id: number): Promise<UpdateResultDto> {
    return await this.productService.deleteById(id)
  }
}

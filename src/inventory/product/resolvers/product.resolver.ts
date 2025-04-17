import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {ProductService} from '../services/product.service'
import {Product} from '../entities/product.entity'
import {CreateProductInput} from '../dto/create-product.input'
import {UpdateProductInput} from '../dto/update-product.input'
import {Pagination} from 'nestjs-typeorm-paginate'
import {DefaultValuePipe, ParseIntPipe} from '@nestjs/common'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => Product)
export class ProductResolver {
  constructor(private readonly productService: ProductService) {}

  @Mutation(() => Product)
  createProduct(@Args('product') createProductInput: CreateProductInput) {
    return this.productService.createProduct(createProductInput)
  }

  @Query(() => [Product])
  findAllProduct(
    @Args('page', {type: () => Int}, new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Args('limit', {type: () => Int}, new DefaultValuePipe(10), ParseIntPipe) limit: number
  ): Promise<Pagination<Product>> {
    limit = limit > 100 ? 100 : limit
    return this.productService.findAll({
      page,
      limit,
      // route: 'http://cats.com/cats',
    })
  }

  @Query(() => Product)
  findOneProduct(@Args('id', {type: () => Int}) id: number) {
    return this.productService.findOne(id)
  }

  @Mutation(() => Product)
  updateProduct(@Args('product') updateProductInput: UpdateProductInput) {
    return this.productService.update(updateProductInput.id_product, updateProductInput)
  }

  @Mutation(() => UpdateResultDto)
  removeProduct(@Args('id', {type: () => Int}) id: number) {
    return this.productService.delete(id)
  }
}

import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {ProductService} from '../services/product.service'
import {Product} from '../entities/product.entity'
import {CreateProductInput} from '../dto/create-product.input'
import {UpdateProductInput} from '../dto/update-product.input'

@Resolver(() => Product)
export class ProductResolver {
  constructor(private readonly productService: ProductService) {}

  @Mutation(() => Product)
  createProduct(@Args('product') createProductInput: CreateProductInput) {
    return this.productService.createProduct(createProductInput)
  }

  @Query(() => [Product])
  findAllProduct() {
    return this.productService.findAll()
  }

  @Query(() => Product)
  findOneProduct(@Args('id', {type: () => Int}) id: number) {
    return this.productService.findOne(id)
  }

  @Mutation(() => Product)
  updateProduct(@Args('product') updateProductInput: UpdateProductInput) {
    return this.productService.update(updateProductInput.id_product, updateProductInput)
  }

  @Mutation(() => Product)
  removeProduct(@Args('id', {type: () => Int}) id: number) {
    return this.productService.delete(id)
  }
}

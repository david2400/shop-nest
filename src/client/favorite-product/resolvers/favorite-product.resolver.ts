import {
  Args,
  Int,
  Mutation,
  Query,
  Resolver,
  // Query, Mutation, Args, Int
} from '@nestjs/graphql'
import {FavoriteProductService} from '../services/favorite-product.service'
import {FavoriteProduct} from '../entities/favorite-product.entity'
import {CreateFavoriteProductInput} from '../dto/create-favorite-product.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => FavoriteProduct)
export class FavoriteProductResolver {
  constructor(private readonly favoriteProductService: FavoriteProductService) {}

  @Mutation(() => FavoriteProduct)
  createFavoriteProduct(
    @Args('createFavoriteProductInput') createFavoriteProductInput: CreateFavoriteProductInput
  ) {
    return this.favoriteProductService.createFavorite(createFavoriteProductInput)
  }

  @Query(() => [FavoriteProduct])
  findAll(@Args('id', {type: () => Int}) id: number) {
    return this.favoriteProductService.findAllFavoriteClient(id)
  }

  // @Query(() => FavoriteProduct)
  // findOne(@Args('id', {type: () => Int}) id: number) {
  //   return this.favoriteProductService.findOne(id)
  // }

  @Mutation(() => UpdateResultDto)
  removeFavoriteProduct(@Args('id', {type: () => Int}) id: number) {
    return this.favoriteProductService.delete(id)
  }
}

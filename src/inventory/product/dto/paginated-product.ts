import {Field, Int, ObjectType} from '@nestjs/graphql'
import {Product} from '../entities/product.entity'

@ObjectType()
export class PaginationMeta {
  @Field(() => Int)
  itemCount: number

  @Field(() => Int)
  totalItems: number

  @Field(() => Int)
  itemsPerPage: number

  @Field(() => Int)
  totalPages: number

  @Field(() => Int)
  currentPage: number
}

@ObjectType()
export class PaginatedProduct {
  @Field(() => [Product])
  items: Product[]

  @Field(() => PaginationMeta)
  meta: PaginationMeta
}

import {ObjectType, Field, ID, Int} from '@nestjs/graphql'
import {Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn} from 'typeorm'
import {Product} from '@modules/inventory/product/entities/product.entity'

@Entity('favorite_product')
@ObjectType()
export class FavoriteProduct {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id_favorite_product'})
  @Field(() => ID)
  id_favorite_product: number

  @Column({
    type: 'int',
    unsigned: true,
  })
  @Field(() => Int)
  client_id: number

  @Column({
    type: 'bigint',
    nullable: false,
  })
  @Field(() => Int)
  product_id: number

  @ManyToOne(() => Product, (product) => product.favorite_product, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'product_id'}])
  product: Product

  // @ManyToOne(() => User, (user) => user.favorite_user, {
  //   cascade: true,
  //   eager: true,
  //   lazy: true,
  // })
  // @JoinColumn([{name: 'user_id'}])
  // user: User
}

import {ObjectType, Field, ID, Int} from '@nestjs/graphql'
import {Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn} from 'typeorm'
import {Product} from '@modules/inventory/product/entities/product.entity'

@ObjectType()
@Entity('favorite_product')
export class FavoriteProduct {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id'})
  @Field(() => ID)
  id: number

  @Column({
    type: 'int',
    nullable: false,
  })
  @Field(() => Int)
  product_id: number

  @ManyToOne(() => Product, (product) => product.favorite_product, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'product_id', referencedColumnName: 'id'}])
  product: Product

  // @ManyToOne(() => User, (user) => user.favorite_user, {
  //   cascade: true,
  //   eager: true,
  //   lazy: true,
  // })
  // @JoinColumn([{name: 'user_id', referencedColumnName: 'id'}])
  // user: User
}

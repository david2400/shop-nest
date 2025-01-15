import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {ObjectType, Field, ID, Float} from '@nestjs/graphql'
import {Column, Entity, OneToMany, PrimaryGeneratedColumn} from 'typeorm'
import {ProductOrder} from '../../product-order/entities/product-order.entity'

@Entity('order')
@ObjectType()
export class Order extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id'})
  @Field(() => ID)
  id: number

  @Column({
    type: 'varchar',
    nullable: true,
  })
  @Field(() => String)
  complementary_order: string

  @Column({
    type: 'decimal',
    nullable: false,
  })
  @Field(() => Float)
  total: number

  @Column({
    type: 'varchar',
    nullable: false,
  })
  @Field(() => String)
  state: string

  @OneToMany(() => ProductOrder, (productOrder) => productOrder.product, {
    eager: true,
    lazy: true,
  })
  product_order: ProductOrder[]
}

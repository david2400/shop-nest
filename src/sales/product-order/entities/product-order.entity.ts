import {Product} from '@modules/inventory/product/entities/product.entity'
import {ObjectType, Field, Int, ID, Float} from '@nestjs/graphql'
import {Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn} from 'typeorm'
import {Order} from '../../order/entities/order.entity'
import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'

@Entity('product_order')
@ObjectType()
export class ProductOrder extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id'})
  @Field(() => ID)
  id: number

  @Column({
    type: 'int',
    nullable: false,
  })
  @Field(() => Int)
  quantity: number

  @Column({
    type: 'decimal',
    nullable: false,
  })
  @Field(() => Float)
  discount: number

  @Column({
    type: 'decimal',
    nullable: false,
  })
  @Field(() => Float)
  subtotal: number

  @Column({
    type: 'decimal',
    nullable: false,
  })
  @Field(() => Float)
  total: number

  @Column({
    type: 'int',
    nullable: false,
  })
  @Field(() => Int)
  product_id: number

  @ManyToOne(() => Product, (product) => product.producto_order, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'product_id', referencedColumnName: 'id'}])
  product: Product

  @Column({
    type: 'int',
    nullable: false,
  })
  @Field(() => Int)
  order_id: number

  @ManyToOne(() => Order, (order) => order.product_order, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'order_id', referencedColumnName: 'id'}])
  order: Order
}

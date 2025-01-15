import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {Product} from '@/src/inventory/product/entities/product.entity'
import {ObjectType, Field, ID, Int} from '@nestjs/graphql'
import {Column, JoinColumn, ManyToOne, PrimaryGeneratedColumn} from 'typeorm'
import {OrderDevolution} from '../../order-devolution/entities/order-devolution.entity'

@ObjectType()
export class OrderDevolutionDetail extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id'})
  @Field(() => ID)
  id: number

  @Column({
    type: 'int',
    nullable: false,
  })
  @Field(() => Int)
  product_id: number

  @ManyToOne(() => Product, (product) => product.order_product, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'product_id', referencedColumnName: 'id'}])
  product: Product

  @ManyToOne(() => OrderDevolution, (orderDevolution) => orderDevolution.order_devolution_detail, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'order_devolution_id', referencedColumnName: 'id'}])
  order_devolution: OrderDevolution
}

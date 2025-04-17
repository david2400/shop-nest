import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {ObjectType, Field, ID, Int} from '@nestjs/graphql'
import {Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn} from 'typeorm'
import {OrderDevolution} from '../../order-devolution/entities/order-devolution.entity'
import {ProductOrder} from '@/src/sales/product-order/entities/product-order.entity'

@Entity('order_devolution_detail')
@ObjectType()
export class OrderDevolutionDetail extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id_order_devolution_detail'})
  @Field(() => ID)
  id_order_devolution_detail: number

  @Column({
    type: 'int',
    nullable: false,
  })
  @Field(() => Int)
  quantity: number

  @Column({
    type: 'varchar',
  })
  @Field(() => String)
  observation: string

  @Column({
    type: 'bigint',
    nullable: false,
  })
  @Field(() => Int)
  order_devolution_id: number

  @ManyToOne(() => OrderDevolution, (orderDevolution) => orderDevolution.order_devolution_detail, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'order_devolution_id'}])
  order_devolution: OrderDevolution

  @Column({
    type: 'bigint',
    nullable: false,
  })
  @Field(() => Int)
  product_order_id: number

  @ManyToOne(() => ProductOrder, (productOrder) => productOrder.order_devolution, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'product_order_id'}])
  product_order: ProductOrder
}

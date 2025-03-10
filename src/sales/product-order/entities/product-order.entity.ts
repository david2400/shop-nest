import {Product} from '@modules/inventory/product/entities/product.entity'
import {ObjectType, Field, Int, ID, Float} from '@nestjs/graphql'
import {Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn} from 'typeorm'
import {Order} from '../../order/entities/order.entity'
import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {OrderDevolutionDetail} from '@/src/devolution/order-devolution-details/entities/order-devolution-detail.entity'
import {DispatchDetail} from '@/src/dispatch/dispatch-details/entities/dispatch-detail.entity'

@Entity('product_order')
@ObjectType()
export class ProductOrder extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id_product_order'})
  @Field(() => ID)
  id_product_order: number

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
    type: 'bigint',
    nullable: false,
  })
  @Field(() => Int)
  product_id: number

  @ManyToOne(() => Product, (product) => product.producto_order, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'product_id'}])
  product: Product

  @Column({
    type: 'bigint',
    nullable: false,
  })
  @Field(() => Int)
  order_id: number

  @ManyToOne(() => Order, (order) => order.product_order, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'order_id'}])
  order: Order

  @OneToMany(() => OrderDevolutionDetail, (orderProduct) => orderProduct.product_order, {
    lazy: true,
  })
  order_devolution: OrderDevolutionDetail[]

  @OneToMany(() => DispatchDetail, (dispatchDetail) => dispatchDetail.product_order, {
    lazy: true,
  })
  dispatch_detail: DispatchDetail[]
}

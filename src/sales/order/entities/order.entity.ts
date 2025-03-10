import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {ObjectType, Field, ID, Float} from '@nestjs/graphql'
import {Column, Entity, OneToMany, PrimaryGeneratedColumn} from 'typeorm'
import {ProductOrder} from '../../product-order/entities/product-order.entity'
import {OrderDevolution} from '@/src/devolution/order-devolution/entities/order-devolution.entity'
import {DispatchProduct} from '@/src/dispatch/dispatch-product/entities/dispatch-product.entity'

@Entity('order')
@ObjectType()
export class Order extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id_order'})
  @Field(() => ID)
  id_order: number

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

  @OneToMany(() => OrderDevolution, (orderDevolution) => orderDevolution.order, {
    eager: true,
    lazy: true,
  })
  order_devolution: OrderDevolution[]

  @OneToMany(() => DispatchProduct, (devolutionProduct) => devolutionProduct.order, {
    lazy: true,
  })
  dispatch_product: DispatchProduct[]
}

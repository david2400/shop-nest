import {Field, ID, Int, ObjectType} from '@nestjs/graphql'
import {Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn} from 'typeorm'
import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {DispatchProduct} from '../../dispatch-product/entities/dispatch-product.entity'
import {ProductOrder} from '@/src/sales/product-order/entities/product-order.entity'

@Entity('dispatch_detail')
@ObjectType()
export class DispatchDetail extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id_dispatch_detail'})
  @Field(() => ID)
  id_dispatch_detail: number

  @Column({
    type: 'bigint',
    nullable: false,
  })
  @Field(() => Int)
  dispatch_product_id: number

  @ManyToOne(() => DispatchProduct, (dispatchProduct) => dispatchProduct.dispatch_detail, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'dispatch_product_id'}])
  dispatch_product: DispatchProduct

  @Column({
    type: 'bigint',
    nullable: false,
  })
  @Field(() => Int)
  product_order_id: number

  @ManyToOne(() => ProductOrder, (productOrder) => productOrder.dispatch_detail, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'product_id'}])
  product_order: ProductOrder
}

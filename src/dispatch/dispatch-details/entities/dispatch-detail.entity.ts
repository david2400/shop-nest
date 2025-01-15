import {Field, ID, Int, ObjectType} from '@nestjs/graphql'
import {Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn} from 'typeorm'
import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {Product} from '@/src/inventory/product/entities/product.entity'
import {DispatchProduct} from '../../dispatch-product/entities/dispatch-product.entity'

@Entity('dispatch_detail')
@ObjectType()
export class DispatchDetail extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id'})
  @Field(() => ID)
  id: number

  @Column({
    type: 'int',
    nullable: false,
  })
  @Field(() => Int)
  product_id: number

  @ManyToOne(() => Product, (dispatchProduct) => dispatchProduct.dispatch_detail, {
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
  dispatch_product_id: number

  @ManyToOne(() => DispatchProduct, (dispatchDetail) => dispatchDetail.dispatch_detail, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'dispatch_product_id', referencedColumnName: 'id'}])
  dispatch_product: DispatchProduct
}

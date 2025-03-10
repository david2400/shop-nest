import {ObjectType, Field, ID, Int} from '@nestjs/graphql'
import {Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn} from 'typeorm'
import {DispatchProduct} from '../../dispatch-product/entities/dispatch-product.entity'
import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'

@Entity('tracking')
@ObjectType()
export class Tracking extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id_trancking'})
  @Field(() => ID)
  id_trancking: number

  @Column({
    type: 'bigint',
    nullable: false,
  })
  @Field(() => Int)
  dispatch_product_id: number

  @ManyToOne(() => DispatchProduct, (dispatchProduct) => dispatchProduct.tracking, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'dispatch_product_id'}])
  dispatch_product: DispatchProduct
}

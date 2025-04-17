import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {ObjectType, Field, ID, Int} from '@nestjs/graphql'
import {Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn} from 'typeorm'
import {Tracking} from '../../tracking/entities/tracking.entity'
import {DispatchDetail} from '../../dispatch-details/entities/dispatch-detail.entity'
import {Order} from '@/src/sales/order/entities/order.entity'

@Entity('dispatch_product')
@ObjectType()
export class DispatchProduct extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id_dispatch_product'})
  @Field(() => ID)
  id_dispatch_product: number

  @Column({
    type: 'varchar',
    nullable: false,
  })
  @Field(() => String)
  guide_number: string

  @Column({
    type: 'varchar',
    nullable: false,
  })
  @Field(() => String)
  address: string

  @Column({
    type: 'date',
    nullable: false,
  })
  @Field(() => Date)
  estimated_delivery_date: Date

  @Column({
    type: 'date',
    nullable: false,
  })
  @Field(() => Date)
  real_delivery_date: Date

  @Column({
    type: 'varchar',
    nullable: false,
  })
  @Field(() => String)
  deparment_origin: string

  @Column({
    type: 'varchar',
    nullable: false,
  })
  @Field(() => String)
  city_origin: string

  @Column({
    type: 'varchar',
    nullable: false,
  })
  @Field(() => String)
  deparment_destination: string

  @Column({
    type: 'varchar',
    nullable: false,
  })
  @Field(() => String)
  city_destination: string

  @Column({
    type: 'bigint',
    nullable: false,
  })
  @Field(() => Int)
  order_id: number

  @ManyToOne(() => Order, (order) => order.dispatch_product, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'product_id'}])
  order: Order

  @OneToMany(() => DispatchDetail, (devolutionProduct) => devolutionProduct.dispatch_product, {
    eager: true,
    lazy: true,
  })
  dispatch_detail: DispatchDetail[]

  @OneToMany(() => Tracking, (dispatchProduct) => dispatchProduct.dispatch_product, {
    eager: true,
    lazy: true,
  })
  tracking: Tracking[]
}

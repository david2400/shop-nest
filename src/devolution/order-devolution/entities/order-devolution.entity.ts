import {ObjectType, Field, ID, Int} from '@nestjs/graphql'
import {Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn} from 'typeorm'
import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {MotiveDevolution} from '../../motive-devolution/entities/motive-devolution.entity'
import {OrderDevolutionDetail} from '../../order-devolution-details/entities/order-devolution-detail.entity'
import {Order} from '@/src/sales/order/entities/order.entity'

@Entity('order_devolution')
@ObjectType()
export class OrderDevolution extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id_order_devolution'})
  @Field(() => ID)
  id_order_devolution: number

  @Column({
    type: 'varchar',
  })
  @Field(() => String)
  observation: string

  @Column({
    type: 'varchar',
    nullable: true,
    default: 'P',
    length: 1,
  })
  @Field(() => String)
  state: string

  @Column({
    type: 'int',
    nullable: false,
  })
  @Field(() => Int)
  motive_devolution_id: number

  @ManyToOne(() => MotiveDevolution, (motiveDevolution) => motiveDevolution.order_devolution, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'motive_devolution_id'}])
  motive_devolution: MotiveDevolution

  @Column({
    type: 'bigint',
    nullable: false,
  })
  @Field(() => Int)
  order_id: number

  @ManyToOne(() => Order, (order) => order.order_devolution, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'order_id'}])
  order: Order

  @OneToMany(
    () => OrderDevolutionDetail,
    (orderDevolutionDetail) => orderDevolutionDetail.order_devolution,
    {
      eager: true,
      lazy: true,
    }
  )
  order_devolution_detail: OrderDevolutionDetail[]
}

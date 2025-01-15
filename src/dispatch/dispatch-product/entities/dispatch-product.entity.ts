import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {ObjectType, Field, ID} from '@nestjs/graphql'
import {Entity, OneToMany, PrimaryGeneratedColumn} from 'typeorm'
import {Tracking} from '../../tracking/entities/tracking.entity'
import {DispatchDetail} from '../../dispatch-details/entities/dispatch-detail.entity'

@Entity('dispatch_product')
@ObjectType()
export class DispatchProduct extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id'})
  @Field(() => ID)
  id: number

  @OneToMany(() => DispatchDetail, (devolutionProduct) => devolutionProduct.product, {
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

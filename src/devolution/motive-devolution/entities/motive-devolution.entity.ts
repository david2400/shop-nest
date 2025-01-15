import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {ObjectType, Field, ID} from '@nestjs/graphql'
import {Column, Entity, OneToMany, PrimaryGeneratedColumn} from 'typeorm'
import {OrderDevolution} from '../../order-devolution/entities/order-devolution.entity'

@ObjectType()
@Entity('motive_devolution')
export class MotiveDevolution extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'int', unsigned: true, name: 'id'})
  @Field(() => ID)
  id: number

  @Column({
    type: 'varchar',
    unique: true,
  })
  @Field(() => String)
  name: string

  @OneToMany(() => OrderDevolution, (orderDevolution) => orderDevolution.motive_devolution, {
    eager: true,
    lazy: true,
  })
  order_devolution: OrderDevolution[]
}

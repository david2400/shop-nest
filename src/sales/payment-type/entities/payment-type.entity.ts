import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {ObjectType, Field, ID} from '@nestjs/graphql'
import {Column, Entity, PrimaryGeneratedColumn} from 'typeorm'

@ObjectType()
@Entity('payment_type')
export class PaymentType extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'int', unsigned: true, name: 'id_payment_type'})
  @Field(() => ID)
  id_payment_type: number

  @Column({
    type: 'varchar',
    nullable: false,
  })
  @Field(() => String)
  name: string
}

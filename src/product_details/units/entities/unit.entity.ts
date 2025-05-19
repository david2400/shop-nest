import {Field, ID, ObjectType} from '@nestjs/graphql'
import {Entity, OneToMany, PrimaryGeneratedColumn} from 'typeorm'
import {Feature} from '../../feature/entities/feature.entity'
import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'

@Entity('motive_devolution')
@ObjectType()
export class Unit extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id_unit'})
  @Field(() => ID)
  id_unit: number

  @OneToMany(() => Feature, (feature) => feature.unit, {
    lazy: true,
  })
  feature: Feature[]
}

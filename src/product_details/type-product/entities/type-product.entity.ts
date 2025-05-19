import {Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn} from 'typeorm'
import {Feature} from '../../feature/entities/feature.entity'
import {Field, ID, ObjectType} from '@nestjs/graphql'
import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'

@Entity('type_product')
@ObjectType()
export class TypeProduct extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id_type_product'})
  @Field(() => ID)
  id_type_product: number

  @Column({
    type: 'varchar',
    unique: true,
  })
  @Field(() => String)
  name: string

  @ManyToMany(() => Feature, (feature) => feature.feature_type_product, {
    cascade: true,
    onUpdate: 'CASCADE',
    lazy: true,
  })
  @JoinTable({
    name: 'feature_product',
    joinColumn: {
      name: 'type_product_id',
    },
    inverseJoinColumn: {
      name: 'feature_id',
    },
  })
  type_product_feature: Feature[]
}

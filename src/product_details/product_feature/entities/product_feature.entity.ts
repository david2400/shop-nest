import {Product} from '@/src/inventory/product/entities/product.entity'
import {ObjectType, Field, ID} from '@nestjs/graphql'
import {Column, Entity, JoinColumn, ManyToOne, PrimaryColumn} from 'typeorm'
import {Feature} from '../../feature/entities/feature.entity'
import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'

@Entity('product_feature')
@ObjectType()
export class ProductFeature extends BaseEntity {
  @PrimaryColumn({type: 'bigint'})
  @Field(() => ID)
  product_id: number

  @PrimaryColumn({type: 'bigint'})
  @Field(() => ID)
  feature_id: number

  @Column({
    type: 'decimal',
  })
  @Field(() => String)
  value: number

  @ManyToOne(() => Product, (product) => product.product_feature, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'product_id'}])
  product: Product

  @ManyToOne(() => Feature, (feature) => feature.product_feature, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'feature_id'}])
  feature: Feature
}

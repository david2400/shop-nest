import {Field, ID, Int, ObjectType} from '@nestjs/graphql'
import {
  Column,
  Entity,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm'
import {Unit} from '../../units/entities/unit.entity'
import {TypeProduct} from '../../type-product/entities/type-product.entity'
import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {ProductFeature} from '../../product-feature/entities/product-feature.entity'

@Entity('feature')
@ObjectType()
export class Feature extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id_feature'})
  @Field(() => ID)
  id_feature: number

  @Column({
    type: 'varchar',
    unique: true,
  })
  @Field(() => String)
  name: string

  @Column({
    type: 'int',
    nullable: false,
    unsigned: true,
  })
  @Field(() => Int)
  unit_id: number

  @ManyToOne(() => Unit, (unit) => unit.feature, {
    cascade: true,
    lazy: true,
    eager: true,
    persistence: false,
  })
  @JoinColumn([{name: 'unit_id'}])
  unit: Unit

  @ManyToMany(() => TypeProduct, (typeProduct) => typeProduct.type_product_feature, {
    lazy: true,
    eager: true,
  })
  feature_type_product: TypeProduct[]

  @OneToMany(() => ProductFeature, (featureProduct) => featureProduct.feature, {
    eager: true,
    lazy: true,
  })
  product_feature: ProductFeature[]
}

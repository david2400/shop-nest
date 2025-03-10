import {ObjectType, Field, ID, Float} from '@nestjs/graphql'
import {Column, Entity, OneToMany, PrimaryGeneratedColumn} from 'typeorm'
import {ProductCombo} from '../../product-combos/entities/product-combo.entity'
import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'

@Entity('combos')
@ObjectType()
export class Combo extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id_combo'})
  @Field(() => ID)
  id_combo: number

  @Column({
    type: 'varchar',
    nullable: false,
  })
  @Field(() => String)
  name: string

  @Column({
    type: 'varchar',
    length: 255,
    nullable: false,
  })
  @Field(() => String)
  description: string

  @Column({
    type: 'varchar',
    nullable: true,
  })
  @Field(() => String)
  image_url?: string

  @Column({
    type: 'bit',
    nullable: false,
    default: true,
  })
  @Field(() => Boolean)
  available: boolean

  @Column({
    type: 'decimal',
    nullable: false,
  })
  @Field(() => Float)
  real_price: number

  @Column({
    type: 'decimal',
    nullable: false,
  })
  @Field(() => Float)
  price: number

  @OneToMany(() => ProductCombo, (comboProduct) => comboProduct.combo, {
    eager: true,
    lazy: true,
    // persistence: false,
  })
  product_combo: ProductCombo[]
}

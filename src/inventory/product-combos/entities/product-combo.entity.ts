import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {Field, ID, Int, ObjectType} from '@nestjs/graphql'
import {Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn} from 'typeorm'
import {Product} from '../../product/entities/product.entity'
import {Combo} from '../../combos/entities/combo.entity'

@Entity('product_combo')
@ObjectType()
export class ProductCombo extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id'})
  @Field(() => ID)
  id: number

  @Column({
    type: 'int',
    nullable: false,
  })
  @Field(() => Int)
  quantity: number

  @Column({
    type: 'int',
    nullable: false,
    unsigned: true,
  })
  @Field(() => Int)
  product_id: number

  @ManyToOne(() => Product, (product) => product.product_combo, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'product_id', referencedColumnName: 'id'}])
  product: Product

  @Column({
    type: 'int',
    nullable: false,
    unsigned: true,
  })
  @Field(() => Int)
  combo_id: number

  @ManyToOne(() => Combo, (combo) => combo.product_combo, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'combo_id', referencedColumnName: 'id'}])
  combo: Combo
}

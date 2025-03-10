import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {Product} from '@/src/inventory/product/entities/product.entity'
import {Field, Float, ID, Int, ObjectType} from '@nestjs/graphql'
import {Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn} from 'typeorm'

@Entity('customization')
@ObjectType()
export class Customization extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id_customization'})
  @Field(() => ID)
  id_customization: number

  @Column({
    type: 'decimal',
  })
  @Field(() => Float)
  subtotal: number

  @Column({
    type: 'decimal',
  })
  @Field(() => Float)
  total: number

  @Column({
    type: 'decimal',
  })
  @Field(() => Float)
  discount: number

  @Column({
    type: 'int',
    unsigned: true,
  })
  @Field(() => Int)
  client_id: number

  // @ManyToOne(() => Client, (client) => client.customization, {
  //   cascade: true,
  //   lazy: true,
  //   persistence: false,
  // })
  // @JoinColumn([{name: 'client_id', referencedColumnName: 'id'}])
  // client: Client

  @ManyToMany(() => Product, (product) => product.product_customization, {
    cascade: true,
    onUpdate: 'CASCADE',
    lazy: true,
  })
  @JoinTable({
    name: 'customization_product',
    joinColumn: {
      name: 'customization_id',
    },
    inverseJoinColumn: {
      name: 'product_id',
    },
  })
  customization_product: Product[]
}

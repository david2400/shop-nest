import {ObjectType, Field, ID} from '@nestjs/graphql'
import {Column, Entity, OneToMany, PrimaryGeneratedColumn} from 'typeorm'
import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {Product} from '../../product/entities/product.entity'

@Entity('supplier')
@ObjectType()
export class Supplier extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'int', unsigned: true, name: 'id_supplier'})
  @Field(() => ID)
  id_supplier: number

  @Column({
    type: 'varchar',
    nullable: false,
  })
  @Field(() => String)
  name: string

  @Column({
    type: 'varchar',
    nullable: false,
  })
  @Field(() => String)
  phone: string

  @Column({
    type: 'varchar',
    nullable: false,
  })
  @Field(() => String)
  address: string

  @Column({
    type: 'varchar',
    nullable: false,
  })
  @Field(() => String)
  email: string

  @OneToMany(() => Product, (productSupplier) => productSupplier.supplier, {
    eager: true,
    lazy: true,
  })
  products: Product[]
}

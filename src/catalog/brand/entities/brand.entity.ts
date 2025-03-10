// import {Product} from '@modules/inventory/product/entities/product.entity'
import {Field, ID, ObjectType} from '@nestjs/graphql'
import {
  PrimaryGeneratedColumn,
  Column,
  Entity,
  OneToMany,
  //  OneToMany
} from 'typeorm'
import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {Product} from '@modules/inventory/product/entities/product.entity'

@Entity('brands')
@ObjectType()
export class Brand extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'int', unsigned: true, name: 'id_brand'})
  @Field(() => ID)
  id_brand: number

  @Column({
    type: 'varchar',
    unique: true,
  })
  @Field(() => String)
  name: string

  @OneToMany(() => Product, (product) => product.brand, {
    lazy: true,
  })
  products: Product[]
}

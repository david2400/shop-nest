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
  @PrimaryGeneratedColumn({type: 'int', unsigned: true, name: 'id'})
  @Field(() => ID)
  id: number

  @Column({
    type: 'varchar',
    unique: true,
  })
  @Field(() => String)
  name: string

  @OneToMany(() => Product, (product) => product.brand, {
    eager: true,
    lazy: true,
  })
  products: Product[]
}

import {Field, ID, ObjectType} from '@nestjs/graphql'
import {Column, Entity, OneToMany, PrimaryGeneratedColumn} from 'typeorm'
import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {Subcategory} from '@modules/catalog/subcategory/entities/subcategory.entity'
import {Product} from '@modules/inventory/product/entities/product.entity'
// import {Product} from '@modules/inventory/product/entities/product.entity'

@Entity('category')
@ObjectType()
export class Category extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'int', unsigned: true, name: 'id_category'})
  @Field(() => ID)
  id_category: number

  @Column({
    type: 'varchar',
    unique: true,
  })
  @Field(() => String)
  name: string

  @Column({
    type: 'varchar',
    nullable: true,
  })
  @Field(() => String)
  slug: string

  @OneToMany(() => Subcategory, (subcategory) => subcategory.category, {
    lazy: true,
  })
  subcategories: Subcategory[]

  @OneToMany(() => Product, (product) => product.category, {
    lazy: true,
  })
  products: Product[]
}

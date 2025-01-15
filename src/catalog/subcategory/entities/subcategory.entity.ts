import {Field, ID, Int, ObjectType} from '@nestjs/graphql'
import {Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn} from 'typeorm'
import {Category} from '@modules/catalog/category/entities/category.entity'
import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {Product} from '@/src/inventory/product/entities/product.entity'

@Entity('subcategory')
@ObjectType()
export class Subcategory extends BaseEntity {
  @PrimaryGeneratedColumn({type: 'int', unsigned: true, name: 'id'})
  @Field(() => ID)
  id: number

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

  @Column({
    type: 'int',
  })
  @Field(() => Int)
  category_id: number

  @ManyToOne(() => Category, (category) => category.subcategories, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'category_id', referencedColumnName: 'id'}])
  category: Category

  @OneToMany(() => Product, (product) => product.subcategory, {
    lazy: true,
  })
  product: Product[]
}

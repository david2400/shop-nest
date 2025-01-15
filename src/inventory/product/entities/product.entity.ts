import {ObjectType, Field, Int, ID, Float} from '@nestjs/graphql'
import {
  Column,
  Entity,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm'
import {Category} from '@modules/catalog/category/entities/category.entity'
import {Supplier} from '../../supplier/entities/supplier.entity'
import {ProductOrder} from '@modules/sales/product-order/entities/product-order.entity'
import {FavoriteProduct} from '@modules/client/favorite-product/entities/favorite-product.entity'
import {Brand} from '@modules/catalog/brand/entities/brand.entity'
import {BaseEntity} from '@/common/domain/entities/base.abstract.entities'
import {Customization} from '@/src/client/customization/entities/customization.entity'
import {Subcategory} from '@/src/catalog/subcategory/entities/subcategory.entity'
import {ProductCombo} from '../../product-combos/entities/product-combo.entity'
import {DispatchDetail} from '@/src/dispatch/dispatch-details/entities/dispatch-detail.entity'
import {OrderDevolutionDetail} from '@/src/devolution/order-devolution-details/entities/order-devolution-detail.entity'

@Entity('product')
@ObjectType()
export class Product extends BaseEntity {
  // @OneToMany(() => ProductFeature, (productFeature) => productFeature.feature, {
  //   lazy: true,
  // })
  // product_feature: ProductFeature[]

  @PrimaryGeneratedColumn({type: 'bigint', unsigned: true, name: 'id'})
  @Field(() => ID)
  id: number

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
    type: 'int',
    nullable: false,
  })
  @Field(() => Int)
  stock: number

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
  unit_price: number

  @Column({
    type: 'decimal',
    nullable: false,
  })
  @Field(() => Float)
  length: number

  @Column({
    type: 'decimal',
    nullable: false,
  })
  @Field(() => Float)
  width: number

  @Column({
    type: 'decimal',
    nullable: false,
  })
  @Field(() => Float)
  height: number

  @Column({
    type: 'decimal',
    nullable: false,
  })
  @Field(() => Float)
  weight: number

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
    type: 'int',
    nullable: false,
  })
  @Field(() => Int)
  brand_id: number

  @ManyToOne(() => Brand, (brand) => brand.products, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'brand_id', referencedColumnName: 'id'}])
  brand: Brand

  @Column({
    type: 'int',
    nullable: false,
  })
  @Field(() => Int)
  category_id: number

  @ManyToOne(() => Category, (category) => category.products, {
    cascade: true,
    lazy: true,
    eager: true,
    persistence: false,
  })
  @JoinColumn([{name: 'category_id', referencedColumnName: 'id'}])
  category: Category

  @ManyToMany(() => Customization, (customization) => customization.customization_product, {
    lazy: true,
    eager: true,
  })
  product_customization: Customization[]

  @Column({
    type: 'int',
    nullable: false,
    unsigned: true,
  })
  @Field(() => Int)
  subcategory_id: number

  @ManyToOne(() => Subcategory, (subcategory) => subcategory.product, {
    cascade: true,
    lazy: true,
    eager: true,
    persistence: false,
  })
  @JoinColumn([{name: 'subcategory_id', referencedColumnName: 'id'}])
  subcategory: Subcategory

  @Column({
    type: 'int',
    nullable: false,
  })
  @Field(() => Int)
  supplier_id: number

  @ManyToOne(() => Supplier, (supplier) => supplier.products, {
    cascade: true,
    lazy: true,
    persistence: false,
  })
  @JoinColumn([{name: 'supplier_id', referencedColumnName: 'id'}])
  supplier: Supplier

  @OneToMany(() => ProductOrder, (productOrder) => productOrder.product, {
    eager: true,
    lazy: true,
  })
  producto_order: ProductOrder[]

  @OneToMany(() => FavoriteProduct, (favorite) => favorite.product, {
    eager: true,
    lazy: true,
  })
  favorite_product: FavoriteProduct[]

  @OneToMany(() => DispatchDetail, (dispatchProduct) => dispatchProduct.product, {
    eager: true,
    lazy: true,
  })
  dispatch_detail: DispatchDetail[]

  @OneToMany(() => ProductOrder, (productOrder) => productOrder.product, {
    lazy: true,
  })
  product_order: ProductOrder[]

  @OneToMany(() => ProductCombo, (productcombo) => productcombo.product, {
    lazy: true,
  })
  product_combo: ProductCombo[]

  @OneToMany(
    () => OrderDevolutionDetail,
    (orderDevolutionDetail) => orderDevolutionDetail.product,
    {
      lazy: true,
    }
  )
  order_product: OrderDevolutionDetail[]
}

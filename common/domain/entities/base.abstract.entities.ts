import {Field} from '@nestjs/graphql'
import {CreateDateColumn, DeleteDateColumn, UpdateDateColumn} from 'typeorm'

export class BaseEntity {
  @CreateDateColumn()
  @Field(() => Date)
  readonly created_at: Date

  @UpdateDateColumn()
  @Field(() => Date, {nullable: true})
  readonly update_at: Date

  @DeleteDateColumn()
  @Field(() => Date, {nullable: true})
  readonly delete_at: Date
}

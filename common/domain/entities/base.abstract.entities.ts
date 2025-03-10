import {Field} from '@nestjs/graphql'
import {CreateDateColumn, DeleteDateColumn, UpdateDateColumn} from 'typeorm'

export class BaseEntity {
  @CreateDateColumn({
    readonly: true,
  })
  @Field(() => Date)
  readonly created_at: Date

  @UpdateDateColumn({
    readonly: true,
  })
  @Field(() => Date, {nullable: true})
  readonly update_at: Date

  @DeleteDateColumn({
    readonly: true,
  })
  @Field(() => Date, {nullable: true})
  readonly delete_at: Date
}

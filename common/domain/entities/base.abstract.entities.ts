import {HideField} from '@nestjs/graphql'
import {CreateDateColumn, DeleteDateColumn, UpdateDateColumn} from 'typeorm'

export class BaseEntity {
  @CreateDateColumn({
    readonly: true,
  })
  @HideField()
  readonly created_at: Date

  @UpdateDateColumn({
    readonly: true,
  })
  @HideField()
  readonly update_at: Date

  @DeleteDateColumn({
    readonly: true,
  })
  @HideField()
  readonly delete_at: Date
}

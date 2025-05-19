import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {Field, ID} from '@nestjs/graphql'
import {IsNumber, IsOptional} from 'class-validator'

export class CreateTypeProductInput extends BaseDto {
  @IsNumber()
  @IsOptional()
  @Field(() => ID, {nullable: true})
  readonly id_type_product: number
}

import {Field, ID, Int, ObjectType} from '@nestjs/graphql'
import {BaseDto} from '@common/domain/dto/base.abstract.dto'
import {IsNotEmpty, IsNumber, IsOptional} from 'class-validator'

@ObjectType()
export class TrackingInput extends BaseDto {
  @IsNumber()
  @IsOptional()
  @Field(() => ID)
  readonly id_trancking: number

  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int, {description: 'Ruta de la categoria categoria'})
  dispatch_product_id: number
}

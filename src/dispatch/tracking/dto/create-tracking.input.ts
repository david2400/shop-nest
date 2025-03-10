import {Field, InputType, Int} from '@nestjs/graphql'
import {BaseDto} from '@common/domain/dto/base.abstract.dto'
import {IsNotEmpty, IsNumber} from 'class-validator'

@InputType()
export class CreateTrackingInput extends BaseDto {
  @IsNumber()
  @IsNotEmpty()
  @Field(() => Int, {description: 'Ruta de la categoria categoria'})
  dispatch_product_id: number
}

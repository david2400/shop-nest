import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {Field, InputType} from '@nestjs/graphql'
import {IsNotEmpty, IsString} from 'class-validator'

@InputType()
export class CreateMotiveDevolutionInput extends BaseDto {
  @IsString()
  @IsNotEmpty()
  @Field(() => String)
  name: string
}

import {BaseDto} from '@/common/domain/dto/base.abstract.dto'
import {InputType} from '@nestjs/graphql'

@InputType()
export class CreateOrderDevolutionDetailInput extends BaseDto {}

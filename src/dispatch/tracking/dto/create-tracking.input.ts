import {InputType} from '@nestjs/graphql'
import {BaseDto} from '@common/domain/dto/base.abstract.dto'

@InputType()
export class CreateTrackingInput extends BaseDto {}

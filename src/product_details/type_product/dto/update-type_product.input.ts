import {CreateTypeProductInput} from './create-type_product.input'
import {PartialType} from '@nestjs/mapped-types'

export class UpdateTypeProductInput extends PartialType(CreateTypeProductInput) {
  id: number
}

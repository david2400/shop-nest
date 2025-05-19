import {CreateTypeProductInput} from './create-type-product.input'
import {PartialType} from '@nestjs/mapped-types'

export class UpdateTypeProductInput extends PartialType(CreateTypeProductInput) {
  id_type_product: number
}

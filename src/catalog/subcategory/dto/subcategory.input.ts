import {InputType} from '@nestjs/graphql'
import {PartialType} from '@nestjs/mapped-types'
import {UpdateSubcategoryInput} from './update-subcategory.input'

@InputType()
export class SubcategoryInput extends PartialType(UpdateSubcategoryInput) {}

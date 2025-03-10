import { CreateUnitInput } from './create-unit.input';
import { PartialType } from '@nestjs/mapped-types';

export class UpdateUnitInput extends PartialType(CreateUnitInput) {
  id: number;
}

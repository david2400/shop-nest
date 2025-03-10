import {Injectable} from '@nestjs/common'
import {CreateTypeProductInput} from '../dto/create-type_product.input'
import {UpdateTypeProductInput} from '../dto/update-type_product.input'

@Injectable()
export class TypeProductService {
  create(createTypeProductInput: CreateTypeProductInput) {
    return 'This action adds a new typeProduct'
  }

  findAll() {
    return `This action returns all typeProduct`
  }

  findOne(id: number) {
    return `This action returns a #${id} typeProduct`
  }

  update(id: number, updateTypeProductInput: UpdateTypeProductInput) {
    return `This action updates a #${id} typeProduct`
  }

  remove(id: number) {
    return `This action removes a #${id} typeProduct`
  }
}

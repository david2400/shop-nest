import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {Supplier} from '../entities/supplier.entity'
import {CreateSupplierInput} from '../dto/create-supplier.input'
import {UpdateSupplierInput} from '../dto/update-supplier.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Injectable()
export class SupplierService {
  constructor(
    @InjectRepository(Supplier)
    private readonly supplierRepository: Repository<Supplier>
  ) {}

  async create(supplier: CreateSupplierInput): Promise<any> {
    try {
      const results = await this.findOneByName(supplier)
      if (results.length != 0) {
        throw new BadRequestException('Product already registered')
      }
      const newSupplier = this.supplierRepository.create(supplier)

      const result = await this.supplierRepository.save(newSupplier)

      return result
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      const result: UpdateResult = await this.supplierRepository.softDelete({id_supplier: id})
      if (result.affected === 0) {
        throw new NotFoundException('The supplier does not exist or could not be deleted')
      }
      return result
    } catch (error) {
      return error
    }
  }

  async restore(id: number) {
    try {
      const result = await this.supplierRepository.recover({id_supplier: id})
      if (result.delete_at === undefined) {
        throw new NotFoundException('The supplier does not exist or could not be restored')
      }
      return result
    } catch (error) {
      return error
    }
  }

  async update(id: number, supplier: UpdateSupplierInput): Promise<UpdateResultDto> {
    try {
      const newSupplier: Supplier = await this.supplierRepository.findOneById(id)
      if (!newSupplier) {
        throw new HttpException(
          {message: 'The subcategory does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }
      this.supplierRepository.merge(newSupplier, supplier)

      const result: UpdateResult = await this.supplierRepository.update(id, newSupplier)
      // if (result.affected === 0) {
      //   throw new NotFoundException('The supplier does not exist or could not be modify')
      // }

      return result
    } catch (error) {
      return error
    }
  }

  async findOneByName(supplier: any): Promise<any[]> {
    try {
      const result = await this.supplierRepository.find({
        where: {name: supplier.name},
      })
      return result
    } catch (error) {
      return error
    }
  }

  async findOne(id: number): Promise<Supplier> {
    try {
      const result = await this.supplierRepository.findOne({
        where: {id_supplier: id},
      })
      return result
    } catch (error) {
      return error
    }
  }

  async findAll(): Promise<Supplier[]> {
    try {
      const result = await this.supplierRepository.find({})
      return result
    } catch (error) {
      return error
    }
  }
}

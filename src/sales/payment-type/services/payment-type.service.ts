import {HttpException, HttpStatus, Injectable} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {PaymentType} from '../entities/payment-type.entity'
import {CreatePaymentTypeInput} from '../dto/create-payment-type.input'
import {UpdatePaymentTypeInput} from '../dto/update-payment-type.input'

@Injectable()
export class PaymentTypeService {
  constructor(
    @InjectRepository(PaymentType)
    private readonly paymentTypeRepository: Repository<PaymentType>
  ) {}

  // async createPaymentType(paymentType: CreatePaymentTypeInput): Promise<InsertResult> {
  //   try {
  //     console.log(paymentType)
  //     const newPaymentType: PaymentType = this.paymentTypeRepository.create(paymentType)

  //     console.log(newPaymentType)
  //     const result: InsertResult = await this.paymentTypeRepository.upsert(newPaymentType, {
  //       conflictPaths: {
  //         name: true,
  //       },
  //     })
  //     console.log(result)
  //     if (result.raw.affectedRows === 0) {
  //       throw new ConflictException('PaymentType with the same name already exists')
  //     }

  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  async createPaymentType(paymentType: CreatePaymentTypeInput): Promise<PaymentType> {
    try {
      // const result = await this.findOneByName(paymentType)

      // if (result.length != 0) {
      //   throw new BadRequestException('PaymentType already registered')
      // }
      const newPaymentType: PaymentType = this.paymentTypeRepository.create(paymentType)

      const results: PaymentType = await this.paymentTypeRepository.save(newPaymentType)

      return results
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResult> {
    try {
      const result: UpdateResult = await this.paymentTypeRepository.softDelete({id: id})

      if (result.affected === 0) {
        throw new HttpException(
          'PaymentType does not exist or could not be deleted!',
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  async restore(id: number): Promise<PaymentType> {
    try {
      const result = await this.paymentTypeRepository.recover({id: id})
      if (result.delete_at === undefined) {
        throw new HttpException(
          {message: 'PaymentType does not exist or could not be restored!'},
          HttpStatus.NOT_FOUND
        )
      }
      return result
    } catch (error) {
      return error
    }
  }

  async update(id: number, paymentType: UpdatePaymentTypeInput): Promise<UpdateResult> {
    try {
      const newPaymentType: PaymentType = await this.paymentTypeRepository.findOneById(id)
      if (!newPaymentType) {
        throw new HttpException(
          {message: 'The paymentType does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.paymentTypeRepository.merge(newPaymentType, paymentType)

      const result: UpdateResult = await this.paymentTypeRepository.update(id, newPaymentType)
      // if (result.affected === 0) {
      //   throw new NotFoundException('paymentType does not exist or could not be modify')
      // }
      return result
    } catch (error) {
      return error
    }
  }

  async findOne(id: number): Promise<PaymentType> {
    const result = await this.paymentTypeRepository.findOne({
      where: {id: id},
    })
    return result
  }

  async findAll(): Promise<PaymentType[]> {
    const result = await this.paymentTypeRepository.find({})
    return result
  }
}

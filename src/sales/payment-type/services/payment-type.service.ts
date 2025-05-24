import {HttpException, HttpStatus, Injectable, NotFoundException} from '@nestjs/common'
import {InjectRepository} from '@nestjs/typeorm'
import {Repository, UpdateResult} from 'typeorm'
import {PaymentType} from '../entities/payment-type.entity'
import {CreatePaymentTypeInput} from '../dto/create-payment-type.input'
import {UpdatePaymentTypeInput} from '../dto/update-payment-type.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {PaymentTypeInput} from '../dto/payment-type.input'
import {Mapper} from '@/common/mapper'
import {GenericService} from '@/common/services'

@Injectable()
export class PaymentTypeService extends GenericService<PaymentType, PaymentTypeInput> {
  constructor(
    @InjectRepository(PaymentType)
    private readonly paymentTypeRepository: Repository<PaymentType>
  ) {
    super(PaymentType, PaymentTypeInput) // ✅ MUST call super()
  }

  protected getRepository(): Repository<PaymentType> {
    return this.paymentTypeRepository
  }

  async createPaymentType(paymentType: CreatePaymentTypeInput): Promise<PaymentTypeInput> {
    try {
      // const result = await this.findOneByName(paymentType)

      // if (result.length != 0) {
      //   throw new BadRequestException('PaymentType already registered')
      // }
      const newPaymentType: PaymentType = this.getRepository().create(paymentType)

      const results: PaymentType = await this.getRepository().save(newPaymentType)

      const paymentTypeDto: PaymentTypeInput = Mapper.create().entityToDto(
        results,
        PaymentTypeInput
      )

      return paymentTypeDto
    } catch (error) {
      return error
    }
  }

  // async delete(id: number): Promise<UpdateResultDto> {
  //   try {
  //     const result: UpdateResult = await this.getRepository().softDelete({
  //       id_payment_type: id,
  //     })

  //     if (result.affected === 0) {
  //       throw new HttpException(
  //         'PaymentType does not exist or could not be deleted!',
  //         HttpStatus.NOT_FOUND
  //       )
  //     }
  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async restore(id: number): Promise<PaymentTypeInput> {
  //   try {
  //     const results = await this.getRepository().recover({id_payment_type: id})
  //     if (results.delete_at === undefined) {
  //       throw new HttpException(
  //         {message: 'PaymentType does not exist or could not be restored!'},
  //         HttpStatus.NOT_FOUND
  //       )
  //     }

  //     const paymentTypeDto: PaymentTypeInput = Mapper.create().entityToDto(
  //       results,
  //       PaymentTypeInput
  //     )

  //     return paymentTypeDto
  //   } catch (error) {
  //     return error
  //   }
  // }

  async update(id: number, paymentType: UpdatePaymentTypeInput): Promise<UpdateResultDto> {
    try {
      const newPaymentType: PaymentType = await this.getRepository().findOneById(id)
      if (!newPaymentType) {
        throw new HttpException(
          {message: 'The paymentType does not exist or could not be modify!'},
          HttpStatus.NOT_FOUND
        )
      }

      this.getRepository().merge(newPaymentType, paymentType)

      const result: UpdateResult = await this.getRepository().update(id, newPaymentType)

      if (result.affected === 0) {
        throw new NotFoundException('paymentType does not exist or could not be modify')
      }

      return result
    } catch (error) {
      return error
    }
  }

  // async findOne(id: number): Promise<PaymentTypeInput> {
  //   const results: PaymentType = await this.getRepository().findOne({
  //     where: {id_payment_type: id},
  //   })
  //   const paymentTypeDto: PaymentTypeInput = Mapper.create().entityToDto(results, PaymentTypeInput)

  //   return paymentTypeDto
  // }

  // async findAll(): Promise<PaymentTypeInput[]> {
  //   const results: PaymentType[] = await this.getRepository().find({})

  //   const paymentTypeDto: PaymentTypeInput[] = Mapper.create().convertToListDto(
  //     results,
  //     PaymentTypeInput
  //   )

  //   return paymentTypeDto
  // }
}

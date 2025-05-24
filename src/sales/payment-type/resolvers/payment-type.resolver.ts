import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {PaymentTypeService} from '../services/payment-type.service'
import {PaymentType} from '../entities/payment-type.entity'
import {CreatePaymentTypeInput} from '../dto/create-payment-type.input'
import {UpdatePaymentTypeInput} from '../dto/update-payment-type.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {PaymentTypeInput} from '../dto/payment-type.input'

@Resolver(() => PaymentType)
export class PaymentTypeResolver {
  constructor(private readonly paymentTypeService: PaymentTypeService) {}

  @Mutation(() => PaymentTypeInput)
  async createPaymentType(
    @Args('paymentType') createPaymentTypeInput: CreatePaymentTypeInput
  ): Promise<PaymentTypeInput> {
    return await this.paymentTypeService.createPaymentType(createPaymentTypeInput)
  }

  @Query(() => [PaymentTypeInput])
  async findAllPaymentType(): Promise<PaymentTypeInput[]> {
    return await this.paymentTypeService.findAll()
  }

  @Query(() => PaymentTypeInput)
  async findOnePaymentType(@Args('id', {type: () => Int}) id: number): Promise<PaymentTypeInput> {
    return await this.paymentTypeService.findOne(id)
  }

  @Mutation(() => UpdateResultDto)
  async updatePaymentType(
    @Args('paymentType') updatePaymentTypeInput: UpdatePaymentTypeInput
  ): Promise<UpdateResultDto> {
    return await this.paymentTypeService.update(
      updatePaymentTypeInput.id_payment_type,
      updatePaymentTypeInput
    )
  }

  @Mutation(() => UpdateResultDto)
  async removePaymentType(@Args('id', {type: () => Int}) id: number): Promise<UpdateResultDto> {
    return await this.paymentTypeService.deleteById(id)
  }
}

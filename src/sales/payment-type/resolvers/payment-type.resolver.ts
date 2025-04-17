import {Resolver, Query, Mutation, Args, Int} from '@nestjs/graphql'
import {PaymentTypeService} from '../services/payment-type.service'
import {PaymentType} from '../entities/payment-type.entity'
import {CreatePaymentTypeInput} from '../dto/create-payment-type.input'
import {UpdatePaymentTypeInput} from '../dto/update-payment-type.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Resolver(() => PaymentType)
export class PaymentTypeResolver {
  constructor(private readonly paymentTypeService: PaymentTypeService) {}

  @Mutation(() => PaymentType)
  createPaymentType(@Args('paymentType') createPaymentTypeInput: CreatePaymentTypeInput) {
    return this.paymentTypeService.createPaymentType(createPaymentTypeInput)
  }

  @Query(() => [PaymentType])
  findAllPaymentType() {
    return this.paymentTypeService.findAll()
  }

  @Query(() => PaymentType)
  findOnePaymentType(@Args('id', {type: () => Int}) id: number) {
    return this.paymentTypeService.findOne(id)
  }

  @Mutation(() => PaymentType)
  updatePaymentType(@Args('paymentType') updatePaymentTypeInput: UpdatePaymentTypeInput) {
    return this.paymentTypeService.update(
      updatePaymentTypeInput.id_payment_type,
      updatePaymentTypeInput
    )
  }

  @Mutation(() => UpdateResultDto)
  removePaymentType(@Args('id', {type: () => Int}) id: number) {
    return this.paymentTypeService.delete(id)
  }
}

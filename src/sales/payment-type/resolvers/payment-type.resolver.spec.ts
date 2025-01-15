import {Test, TestingModule} from '@nestjs/testing'
import {PaymentTypeResolver} from './payment-type.resolver'
import {PaymentTypeService} from '../services/payment-type.service'

describe('PaymentTypeResolver', () => {
  let resolver: PaymentTypeResolver

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PaymentTypeResolver, PaymentTypeService],
    }).compile()

    resolver = module.get<PaymentTypeResolver>(PaymentTypeResolver)
  })

  it('should be defined', () => {
    expect(resolver).toBeDefined()
  })
})

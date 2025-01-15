import {Test, TestingModule} from '@nestjs/testing'
import {CustomizationResolver} from './customization.resolver'
import {CustomizationService} from '../services/customization.service'

describe('CustomizationResolver', () => {
  let resolver: CustomizationResolver

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CustomizationResolver, CustomizationService],
    }).compile()

    resolver = module.get<CustomizationResolver>(CustomizationResolver)
  })

  it('should be defined', () => {
    expect(resolver).toBeDefined()
  })
})

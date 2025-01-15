import {Test, TestingModule} from '@nestjs/testing'
import {DispatchProductService} from './dispatch-product.service'

describe('DispatchProductService', () => {
  let service: DispatchProductService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DispatchProductService],
    }).compile()

    service = module.get<DispatchProductService>(DispatchProductService)
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })
})

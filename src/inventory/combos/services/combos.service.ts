import {HttpException, HttpStatus, Injectable} from '@nestjs/common'
// import {CreateComboInput} from '../dto/create-combo.input'
import {UpdateComboInput} from '../dto/update-combo.input'
import {Combo} from '../entities/combo.entity'
import {Repository, UpdateResult} from 'typeorm'
import {InjectRepository} from '@nestjs/typeorm'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {ComboInput} from '../dto/combo.input'
import {GenericService} from '@/common/services'

@Injectable()
export class CombosService extends GenericService<Combo, ComboInput> {
  constructor(
    @InjectRepository(Combo)
    private comboRepository: Repository<Combo>
    // @Inject(forwardRef(() => ComboProductService))
    // private comboProductService: ComboProductService
  ) {
    super(Combo, ComboInput)
  }

  protected getRepository(): Repository<Combo> {
    return this.comboRepository
  }

  // async create(productCombo: CreateComboInput): Promise<any> {
  //   const newProductCombo = this.getRepository().create(productCombo)

  //   console.log(productCombo)
  //   console.log(newProductCombo)
  // let results = await this.getRepository().save(newProductCombo)
  // console.log(results)
  // const comboId = results.id

  // Asignar el ID del combo a cada objeto dentro de combo_product
  // if (comboId) {
  //   const comboProducts = productCombo.combo_product.map((cp) => {
  //     return {...cp, comboId: comboId}
  //   })
  //   console.log(comboProducts)
  //   results = await this.comboProductService.createMany(comboProducts)
  // }

  //   return results
  // }

  // async delete(id: number): Promise<UpdateResultDto> {
  //   const result = await this.getRepository().softDelete({id_combo: id})
  //   if (result.affected === 0) {
  //     throw new HttpException(
  //       {message: 'The combo does not exist or could not be deleted!'},
  //       HttpStatus.NOT_FOUND
  //     )
  //   }
  //   return result
  // }

  // async restore(id: number) {
  //   const result = await this.getRepository().recover({id_combo: id})
  //   if (result.delete_at === undefined) {
  //     throw new HttpException(
  //       {message: 'The combo does not exist or could not be restored!'},
  //       HttpStatus.NOT_FOUND
  //     )
  //   }
  //   return result
  // }

  async update(id: number, product: UpdateComboInput): Promise<UpdateResultDto> {
    const newProduct = this.getRepository().create(product)
    const result: UpdateResult = await this.getRepository().update({id_combo: id}, newProduct)
    if (result.affected === 0) {
      throw new HttpException(
        {message: 'The combo does not exist or could not be modify!'},
        HttpStatus.NOT_FOUND
      )
    }
    return result
  }

  // async findOneByName(product: any): Promise<combo[]> {
  //   const result = await this.getRepository().find({
  //     where: {combo_product: {id: product.id}},
  //   })
  //   return result
  // }

  // async findOne(id: number): Promise<Combo> {
  //   const result = await this.getRepository().findOne({
  //     where: {id_combo: id},
  //   })
  //   return result
  // }

  // async findAll(): Promise<Combo[]> {
  //   const result = await this.getRepository().find({withDeleted: true})
  //   return result
  // }
}

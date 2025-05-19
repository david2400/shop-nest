import {
  Injectable,
  NotFoundException,
  // NotFoundException
} from '@nestjs/common'
import {Repository, UpdateResult} from 'typeorm'
import {InjectRepository} from '@nestjs/typeorm'
// import {CreateFavoriteProductInput} from '../dto/create-favorite-product.input'
// import {UpdateFavoriteProductInput} from '../dto/update-favorite-product.input'
import {FavoriteProduct} from '../entities/favorite-product.entity'
import {ProductService} from '@modules/inventory/product/services/product.service'
import {CreateFavoriteProductInput} from '../dto/create-favorite-product.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'
import {FavoriteProductInput} from '../dto/favorite-product.input'
import {Mapper} from '@/common/mapper'
import {GenericService} from '@/common/services'

@Injectable()
export class FavoriteProductService extends GenericService<FavoriteProduct, FavoriteProductInput> {
  constructor(
    @InjectRepository(FavoriteProduct)
    private readonly favoriteRepository: Repository<FavoriteProduct>,
    private readonly productService: ProductService
  ) {
    super(FavoriteProduct, FavoriteProductInput)
  }

  protected getRepository(): Repository<FavoriteProduct> {
    return this.favoriteRepository
  }

  async createFavorite(favorite: CreateFavoriteProductInput): Promise<FavoriteProductInput> {
    try {
      let result = await this.restoreByUser(favorite.client_id, favorite.product_id)

      if (result.deleted_at === undefined) {
        const newFavorite = this.getRepository().create(favorite)

        const saves = await this.getRepository().save(newFavorite)

        result = Mapper.create().entityToDto(saves, FavoriteProductInput)
      }

      return result
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      const result: UpdateResult = await this.getRepository().softDelete({
        id_favorite_product: id,
      })
      if (result.affected === 0) {
        throw new NotFoundException('subcategory does not exist or could not be deleted')
      }
      return result
    } catch (error) {
      return error
    }
  }

  async restoreByUser(idClient: number, idProduct: number): Promise<FavoriteProductInput> {
    try {
      const result: FavoriteProduct = await this.getRepository().recover({
        client_id: idClient,
        product_id: idProduct,
      })

      const favoriteProductDto: FavoriteProductInput = Mapper.create().entityToDto(
        result,
        FavoriteProductInput
      )
      return favoriteProductDto
    } catch (error) {
      return error
    }
  }

  async findAllFavoriteClient(idClient: number): Promise<FavoriteProductInput[]> {
    try {
      const result: FavoriteProduct[] = await this.getRepository().find({
        where: {
          client_id: idClient,
        },
      })

      const favoriteProductDto: FavoriteProductInput[] = Mapper.create().convertToListDto(
        result,
        FavoriteProductInput
      )
      return favoriteProductDto
    } catch (error) {
      return error
    }
  }
}

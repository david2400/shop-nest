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
import {UpdateFavoriteProductInput} from '../dto/update-favorite-product.input'
import {UpdateResultDto} from '@/common/domain/dto/update-result.dto'

@Injectable()
export class FavoriteProductService {
  constructor(
    @InjectRepository(FavoriteProduct)
    private readonly favoriteRepository: Repository<FavoriteProduct>,
    private readonly productService: ProductService
  ) {}

  async createFavorite(favorite: CreateFavoriteProductInput): Promise<any> {
    try {
      const result = await this.restoreByUser(favorite.client_id, favorite.product_id)
      if (result.deleteAt === undefined) {
        const newFavorite = this.favoriteRepository.create(favorite)

        return await this.favoriteRepository.save(newFavorite)
      }

      return result
    } catch (error) {
      return error
    }
  }

  async delete(id: number): Promise<UpdateResultDto> {
    try {
      const result: UpdateResult = await this.favoriteRepository.softDelete({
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

  async restoreByUser(idClient: number, idProduct: number) {
    try {
      return await this.favoriteRepository.recover({
        client_id: idClient,
        product_id: idProduct,
      })
    } catch (error) {
      return error
    }
  }

  async findAllFavoriteClient(idClient: number): Promise<UpdateFavoriteProductInput[]> {
    try {
      const result = await this.favoriteRepository.find({
        where: {
          client_id: idClient,
        },
      })
      return result
    } catch (error) {
      return error
    }
  }
}

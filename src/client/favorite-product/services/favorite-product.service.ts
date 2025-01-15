import {
  Injectable,
  // NotFoundException
} from '@nestjs/common'
import {Repository} from 'typeorm'
import {InjectRepository} from '@nestjs/typeorm'
// import {CreateFavoriteProductInput} from '../dto/create-favorite-product.input'
// import {UpdateFavoriteProductInput} from '../dto/update-favorite-product.input'
import {FavoriteProduct} from '../entities/favorite-product.entity'
import {ProductService} from '@modules/inventory/product/services/product.service'

@Injectable()
export class FavoriteProductService {
  constructor(
    @InjectRepository(FavoriteProduct)
    private readonly favoriteRepository: Repository<FavoriteProduct>,
    private readonly productService: ProductService
  ) {}

  // async createFavorite(favorite: CreateFavoriteProductInput): Promise<any> {
  //   try {
  //     const result = await this.restoreByUser(favorite.user.id, favorite.productId)
  //     if (result.deleteAt === undefined) {
  //       const newFavorite = this.favoriteRepository.create(favorite)
  //       const product = await this.productService.findOne(favorite.productId)
  //       newFavorite.products = product
  //       return await this.favoriteRepository.save(newFavorite)
  //     }

  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async delete(id: number) : Promise<UpdateResult> {
  //   try {
  //     const result:UpdateResult = await this.favoriteRepository.softDelete({id: id})
  //     if (result.affected === 0) {
  //       throw new NotFoundException('subcategory does not exist or could not be deleted')
  //     }
  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async restoreByUser(idClient: number, idProduct: number) {
  //   try {
  //     return await this.favoriteRepository.recover({
  //       user: {id: idClient},
  //       products: {id: idProduct},
  //     })
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async findOne(body: any): Promise<UpdateFavoriteProductInput> {
  //   try {
  //     const result = await this.favoriteRepository.findOne({
  //       where: {
  //         user: {id: body.idClient},
  //         products: {id: body.idProduct},
  //       },
  //     })
  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }

  // async findAllFavoriteClient(idClient: number): Promise<UpdateFavoriteProductInput[]> {
  //   try {
  //     const result = await this.favoriteRepository.find({
  //       where: {
  //         user: {id: idClient},
  //       },
  //     })
  //     return result
  //   } catch (error) {
  //     return error
  //   }
  // }
}

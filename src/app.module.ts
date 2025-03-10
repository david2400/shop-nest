import {Module} from '@nestjs/common'
import {FiltersModule} from '@/filters/filters.module'
import {ConfigsModule} from '@config/config.module'
import {CatalogModule} from '@modules/catalog/catalog.module'
// import {InventoryModule} from '@modules/inventory/inventory.module'
import {InventoryModule} from '@modules/inventory/inventory.module'
import {ClientModule} from '@modules/client/client.module'
import {SalesModule} from '@modules/sales/sales.module'
// import {NotificationModule} from './notification/notification.module'
import {DispatchModule} from './dispatch/dispatch.module'
import {DevolutionModule} from './devolution/devolution.module'
import { TypeProductModule } from './product_details/type_product/type_product.module';
import { ProductFeatureModule } from './product_details/product_feature/product_feature.module';
import { ProductDetailsModule } from './product_details/product_details.module';

@Module({
  providers: [FiltersModule],
  imports: [
    ConfigsModule,
    CatalogModule,
    InventoryModule,
    ClientModule,
    SalesModule,
    DispatchModule,
    DevolutionModule,
    TypeProductModule,
    ProductFeatureModule,
    ProductDetailsModule,
    // NotificationModule,
  ],
})
export class AppModule {}

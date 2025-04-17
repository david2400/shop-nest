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
    // NotificationModule,
  ],
})
export class AppModule {}

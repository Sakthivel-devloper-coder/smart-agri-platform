import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MarketplaceRoutingModule } from './marketplace-routing.module';
import { ProductListComponent } from './pages/product-list/product-list.component';

@NgModule({
  declarations: [ProductListComponent],
  imports: [SharedModule, MarketplaceRoutingModule]
})
export class MarketplaceModule { }

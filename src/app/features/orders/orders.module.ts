import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { OrdersRoutingModule } from './orders-routing.module';
import { OrderListComponent } from './pages/order-list/order-list.component';

@NgModule({
  declarations: [OrderListComponent],
  imports: [SharedModule, OrdersRoutingModule]
})
export class OrdersModule { }

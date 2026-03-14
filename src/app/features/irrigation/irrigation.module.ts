import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { IrrigationRoutingModule } from './irrigation-routing.module';
import { IrrigationDashboardComponent } from './pages/irrigation-dashboard/irrigation-dashboard.component';

@NgModule({
  declarations: [IrrigationDashboardComponent],
  imports: [SharedModule, IrrigationRoutingModule]
})
export class IrrigationModule { }

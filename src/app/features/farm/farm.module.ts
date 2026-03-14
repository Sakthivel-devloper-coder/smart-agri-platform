import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { FarmRoutingModule } from './farm-routing.module';
import { FarmListComponent } from './pages/farm-list/farm-list.component';
import { FarmFormComponent } from './pages/farm-form/farm-form.component';
import { FarmTableComponent } from './components/farm-table/farm-table.component';
import { FarmCardComponent } from './components/farm-card/farm-card.component';

@NgModule({
  declarations: [
    FarmListComponent,
    FarmFormComponent,
    FarmTableComponent,
    FarmCardComponent
  ],
  imports: [
    SharedModule,
    FarmRoutingModule
  ]
})
export class FarmModule { }

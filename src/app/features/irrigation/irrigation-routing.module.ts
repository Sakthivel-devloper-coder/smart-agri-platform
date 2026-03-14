import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IrrigationDashboardComponent } from './pages/irrigation-dashboard/irrigation-dashboard.component';

const routes: Routes = [
  { path: '', component: IrrigationDashboardComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class IrrigationRoutingModule { }

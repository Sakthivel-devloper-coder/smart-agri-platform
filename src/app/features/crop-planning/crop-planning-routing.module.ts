import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CropPlannerComponent } from './pages/crop-planner/crop-planner.component';

const routes: Routes = [
  { path: '', component: CropPlannerComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CropPlanningRoutingModule { }

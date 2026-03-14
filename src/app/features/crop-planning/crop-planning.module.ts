import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { CropPlanningRoutingModule } from './crop-planning-routing.module';
import { CropPlannerComponent } from './pages/crop-planner/crop-planner.component';

@NgModule({
  declarations: [CropPlannerComponent],
  imports: [SharedModule, CropPlanningRoutingModule]
})
export class CropPlanningModule { }

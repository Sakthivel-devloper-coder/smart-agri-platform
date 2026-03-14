import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { DiseaseDetectionRoutingModule } from './disease-detection-routing.module';
import { DiseaseUploadComponent } from './pages/disease-upload/disease-upload.component';

@NgModule({
  declarations: [DiseaseUploadComponent],
  imports: [SharedModule, DiseaseDetectionRoutingModule]
})
export class DiseaseDetectionModule { }

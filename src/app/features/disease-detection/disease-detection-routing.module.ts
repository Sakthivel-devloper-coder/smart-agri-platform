import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DiseaseUploadComponent } from './pages/disease-upload/disease-upload.component';

const routes: Routes = [
  { path: '', component: DiseaseUploadComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DiseaseDetectionRoutingModule { }

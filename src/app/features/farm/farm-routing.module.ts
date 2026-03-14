import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FarmListComponent } from './pages/farm-list/farm-list.component';
import { FarmFormComponent } from './pages/farm-form/farm-form.component';

const routes: Routes = [
  { path: '', component: FarmListComponent },
  { path: 'add', component: FarmFormComponent },
  { path: 'edit/:id', component: FarmFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FarmRoutingModule { }

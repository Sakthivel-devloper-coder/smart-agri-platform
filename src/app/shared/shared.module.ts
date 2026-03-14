import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MaterialModule } from './material.module';
import { DashboardCardComponent } from './components/dashboard-card/dashboard-card.component';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { CropCardComponent } from './components/crop-card/crop-card.component';
import { ChartWidgetComponent } from './components/chart-widget/chart-widget.component';
import { ImageUploadComponent } from './components/image-upload/image-upload.component';
import { MapViewComponent } from './components/map-view/map-view.component';
import { DataTableComponent } from './components/data-table/data-table.component';
import { NotificationCardComponent } from './components/notification-card/notification-card.component';

const components = [
  DashboardCardComponent,
  ProductCardComponent,
  CropCardComponent,
  ChartWidgetComponent,
  ImageUploadComponent,
  MapViewComponent,
  DataTableComponent,
  NotificationCardComponent
];

@NgModule({
  declarations: components,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MaterialModule
  ],
  exports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MaterialModule,
    ...components
  ]
})
export class SharedModule { }

import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardHomeComponent } from './pages/dashboard-home/dashboard-home.component';
import { WeatherCardComponent } from './components/weather-card/weather-card.component';
import { CropHealthCardComponent } from './components/crop-health-card/crop-health-card.component';
import { IrrigationStatusComponent } from './components/irrigation-status/irrigation-status.component';
import { MarketPriceCardComponent } from './components/market-price-card/market-price-card.component';
import { AlertsPanelComponent } from './components/alerts-panel/alerts-panel.component';

@NgModule({
  declarations: [
    DashboardHomeComponent,
    WeatherCardComponent,
    CropHealthCardComponent,
    IrrigationStatusComponent,
    MarketPriceCardComponent,
    AlertsPanelComponent
  ],
  imports: [
    SharedModule,
    DashboardRoutingModule
  ]
})
export class DashboardModule { }

import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { WeatherRoutingModule } from './weather-routing.module';
import { WeatherDashboardComponent } from './pages/weather-dashboard/weather-dashboard.component';

@NgModule({
  declarations: [WeatherDashboardComponent],
  imports: [SharedModule, WeatherRoutingModule]
})
export class WeatherModule { }

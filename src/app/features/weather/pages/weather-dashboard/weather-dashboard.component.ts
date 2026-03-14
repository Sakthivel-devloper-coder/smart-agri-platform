import { Component } from '@angular/core';

@Component({
  selector: 'app-weather-dashboard',
  templateUrl: './weather-dashboard.component.html',
  styleUrls: ['./weather-dashboard.component.scss']
})
export class WeatherDashboardComponent {
  currentWeather = { temp: 28, humidity: 65, wind: 12, condition: 'Sunny' };
  forecast = [
    { day: 'Mon', temp: 30, rain: 10 },
    { day: 'Tue', temp: 28, rain: 40 },
    { day: 'Wed', temp: 27, rain: 60 },
    { day: 'Thu', temp: 29, rain: 20 },
    { day: 'Fri', temp: 31, rain: 5 }
  ];
}

import { Component } from '@angular/core';

@Component({
  selector: 'app-weather-card',
  templateUrl: './weather-card.component.html',
  styleUrls: ['./weather-card.component.scss']
})
export class WeatherCardComponent {
  weather = {
    temperature: 28,
    condition: 'Sunny',
    humidity: 65,
    windSpeed: 12
  };
}

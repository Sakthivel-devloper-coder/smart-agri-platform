import { Component } from '@angular/core';

@Component({
  selector: 'app-market-price-card',
  templateUrl: './market-price-card.component.html',
  styleUrls: ['./market-price-card.component.scss']
})
export class MarketPriceCardComponent {
  prices = [
    { crop: 'Rice', price: 2500, unit: 'per quintal', trend: 'up' },
    { crop: 'Wheat', price: 2200, unit: 'per quintal', trend: 'down' },
    { crop: 'Tomato', price: 35, unit: 'per kg', trend: 'up' }
  ];
}

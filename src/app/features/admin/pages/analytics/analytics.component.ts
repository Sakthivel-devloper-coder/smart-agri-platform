import { Component } from '@angular/core';

@Component({
  selector: 'app-analytics',
  templateUrl: './analytics.component.html',
  styleUrls: ['./analytics.component.scss']
})
export class AnalyticsComponent {
  cropData = {
    labels: ['Rice', 'Wheat', 'Tomato', 'Onion', 'Potato'],
    datasets: [{
      label: 'Crop Distribution',
      data: [30, 25, 20, 15, 10],
      backgroundColor: ['#4CAF50', '#FFC107', '#F44336', '#9C27B0', '#2196F3']
    }]
  };

  revenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Monthly Revenue',
      data: [120000, 150000, 180000, 160000, 200000, 220000],
      backgroundColor: '#4CAF50'
    }]
  };
}

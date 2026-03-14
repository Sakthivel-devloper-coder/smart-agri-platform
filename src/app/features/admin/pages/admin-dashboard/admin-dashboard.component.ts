import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent {
  stats = [
    { title: 'Total Farmers', value: 1250, icon: 'people', trend: 'up' as const, trendValue: '+12%' },
    { title: 'Active Orders', value: 342, icon: 'shopping_cart', trend: 'up' as const, trendValue: '+8%' },
    { title: 'Revenue', value: '₹12.5L', icon: 'attach_money', trend: 'up' as const, trendValue: '+15%' },
    { title: 'Disease Reports', value: 89, icon: 'bug_report', trend: 'down' as const, trendValue: '-5%' }
  ];

  chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Revenue',
      data: [65, 59, 80, 81, 56, 55],
      borderColor: 'rgb(75, 192, 192)',
      tension: 0.1
    }]
  };
}

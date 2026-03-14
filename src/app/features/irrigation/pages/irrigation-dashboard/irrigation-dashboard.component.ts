import { Component } from '@angular/core';

@Component({
  selector: 'app-irrigation-dashboard',
  templateUrl: './irrigation-dashboard.component.html',
  styleUrls: ['./irrigation-dashboard.component.scss']
})
export class IrrigationDashboardComponent {
  soilMoisture = 65;
  schedule = [
    { date: 'Today', time: '6:00 AM', status: 'Completed' },
    { date: 'Today', time: '6:00 PM', status: 'Scheduled' },
    { date: 'Tomorrow', time: '6:00 AM', status: 'Scheduled' },
    { date: 'Tomorrow', time: '6:00 PM', status: 'Scheduled' }
  ];
  zones = [
    { name: 'Zone A', area: 25, moisture: 70, active: true },
    { name: 'Zone B', area: 30, moisture: 55, active: true },
    { name: 'Zone C', area: 20, moisture: 45, active: false },
    { name: 'Zone D', area: 35, moisture: 60, active: true }
  ];
}

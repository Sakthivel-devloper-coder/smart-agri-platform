import { Component } from '@angular/core';

@Component({
  selector: 'app-alerts-panel',
  templateUrl: './alerts-panel.component.html',
  styleUrls: ['./alerts-panel.component.scss']
})
export class AlertsPanelComponent {
  alerts = [
    { icon: 'warning', message: 'Rain Expected Tomorrow', type: 'warning', time: '2 hours ago' },
    { icon: 'bug_report', message: 'Pest Risk Alert', type: 'error', time: '5 hours ago' },
    { icon: 'check_circle', message: 'Order Received', type: 'success', time: '1 day ago' }
  ];
}

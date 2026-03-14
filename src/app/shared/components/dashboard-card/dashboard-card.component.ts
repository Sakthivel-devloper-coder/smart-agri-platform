import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-dashboard-card',
  templateUrl: './dashboard-card.component.html',
  styleUrls: ['./dashboard-card.component.scss']
})
export class DashboardCardComponent {
  @Input() title: string = '';
  @Input() icon: string = '';
  @Input() iconColor: string = 'text-blue-500';
  @Input() value: string | number = '';
  @Input() subtitle: string = '';
  @Input() trend?: 'up' | 'down';
  @Input() trendValue?: string;
}

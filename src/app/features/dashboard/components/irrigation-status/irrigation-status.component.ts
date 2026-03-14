import { Component } from '@angular/core';

@Component({
  selector: 'app-irrigation-status',
  templateUrl: './irrigation-status.component.html',
  styleUrls: ['./irrigation-status.component.scss']
})
export class IrrigationStatusComponent {
  irrigation = {
    soilMoisture: 45,
    status: 'Active',
    nextSchedule: 'Tomorrow 6:00 AM'
  };
}

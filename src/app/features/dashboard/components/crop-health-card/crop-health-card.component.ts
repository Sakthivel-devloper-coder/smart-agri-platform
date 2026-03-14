import { Component } from '@angular/core';

@Component({
  selector: 'app-crop-health-card',
  templateUrl: './crop-health-card.component.html',
  styleUrls: ['./crop-health-card.component.scss']
})
export class CropHealthCardComponent {
  cropHealth = {
    status: 'Good',
    percentage: 85,
    issues: 2
  };
}

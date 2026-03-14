import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-crop-card',
  templateUrl: './crop-card.component.html',
  styleUrls: ['./crop-card.component.scss']
})
export class CropCardComponent {
  @Input() crop: any;
}

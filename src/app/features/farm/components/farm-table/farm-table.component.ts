import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Farm } from '../../models/farm.model';

@Component({
  selector: 'app-farm-table',
  templateUrl: './farm-table.component.html',
  styleUrls: ['./farm-table.component.scss']
})
export class FarmTableComponent {
  @Input() farms: Farm[] = [];
  @Output() edit = new EventEmitter<string>();

  displayedColumns: string[] = ['name', 'location', 'area', 'soilType', 'waterSource', 'actions'];
}

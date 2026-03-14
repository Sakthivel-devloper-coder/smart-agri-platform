import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-farm-list',
  templateUrl: './farm-list.component.html',
  styleUrls: ['./farm-list.component.scss']
})
export class FarmListComponent {
  viewMode: 'grid' | 'list' = 'grid';
  
  farms = [
    {
      id: '1',
      name: 'Green Valley Farm',
      location: 'Punjab, India',
      area: 50,
      crops: 5,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400'
    },
    {
      id: '2',
      name: 'Sunrise Fields',
      location: 'Haryana, India',
      area: 75,
      crops: 3,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400'
    },
    {
      id: '3',
      name: 'Golden Harvest',
      location: 'Maharashtra, India',
      area: 100,
      crops: 7,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400'
    },
    {
      id: '4',
      name: 'River Side Farm',
      location: 'Gujarat, India',
      area: 60,
      crops: 4,
      status: 'Inactive',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400'
    }
  ];

  constructor(private router: Router) {}

  addFarm(): void {
    this.router.navigate(['/farms/add']);
  }

  viewFarm(farm: any): void {
    console.log('View farm:', farm);
  }

  editFarm(farm: any): void {
    this.router.navigate(['/farms/edit', farm.id]);
  }
}

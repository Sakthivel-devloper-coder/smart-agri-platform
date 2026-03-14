import { Component } from '@angular/core';

@Component({
  selector: 'app-user-management',
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.scss']
})
export class UserManagementComponent {
  users = [
    { id: 1, name: 'Farmer A', email: 'farmer@example.com', role: 'Farmer', status: 'Active', joinDate: '2024-01-15' },
    { id: 2, name: 'Buyer B', email: 'buyer@example.com', role: 'Buyer', status: 'Active', joinDate: '2024-02-20' },
    { id: 3, name: 'Farmer C', email: 'farmerc@example.com', role: 'Farmer', status: 'Pending', joinDate: '2024-03-10' }
  ];
  displayedColumns = ['name', 'email', 'role', 'status', 'joinDate'];
}

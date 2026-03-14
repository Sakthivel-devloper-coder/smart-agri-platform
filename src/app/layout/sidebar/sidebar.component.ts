import { Component } from '@angular/core';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  menuItems: MenuItem[] = [
    { label: 'Home', icon: 'home', route: '/dashboard' },
    { label: 'Field Management', icon: 'agriculture', route: '/farms' },
    { label: 'AI Crop Planning', icon: 'eco', route: '/crop-planning' },
    { label: 'Disease Detection', icon: 'bug_report', route: '/disease-detection' },
    { label: 'Weather', icon: 'wb_sunny', route: '/weather' },
    { label: 'Smart Irrigation', icon: 'water_drop', route: '/irrigation' },
    { label: 'Marketplace', icon: 'store', route: '/marketplace' },
    { label: 'Orders', icon: 'shopping_cart', route: '/orders' },
    { label: 'Notifications', icon: 'notifications', route: '/notifications' },
    { label: 'Admin', icon: 'admin_panel_settings', route: '/admin' }
  ];
}

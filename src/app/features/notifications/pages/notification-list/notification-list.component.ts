import { Component } from '@angular/core';

@Component({
  selector: 'app-notification-list',
  templateUrl: './notification-list.component.html',
  styleUrls: ['./notification-list.component.scss']
})
export class NotificationListComponent {
  filter = 'all';
  
  notifications = [
    { id: 1, type: 'weather', title: 'Heavy Rain Alert', message: 'Heavy rainfall expected in your area tomorrow. Prepare accordingly.', time: '2 hours ago', read: false },
    { id: 2, type: 'alerts', title: 'Pest Risk Warning', message: 'High pest activity detected in Zone A. Immediate action recommended.', time: '5 hours ago', read: false },
    { id: 3, type: 'orders', title: 'Order Delivered', message: 'Your order #10234 has been successfully delivered.', time: '1 day ago', read: false },
    { id: 4, type: 'weather', title: 'Optimal Irrigation Time', message: 'Weather conditions are ideal for irrigation today at 6 PM.', time: '2 days ago', read: true },
    { id: 5, type: 'alerts', title: 'Soil Moisture Low', message: 'Zone B soil moisture is below optimal level. Consider watering.', time: '3 days ago', read: true },
    { id: 6, type: 'orders', title: 'New Order Received', message: 'You have received a new order for 50 quintals of wheat.', time: '4 days ago', read: true }
  ];

  get filteredNotifications() {
    if (this.filter === 'all') return this.notifications;
    if (this.filter === 'unread') return this.notifications.filter(n => !n.read);
    return this.notifications.filter(n => n.type === this.filter);
  }

  getFilterTitle(): string {
    const titles: any = {
      all: 'All Notifications',
      unread: 'Unread Notifications',
      weather: 'Weather Notifications',
      alerts: 'Alert Notifications',
      orders: 'Order Notifications'
    };
    return titles[this.filter] || 'Notifications';
  }

  getIcon(type: string): string {
    const icons: any = {
      weather: 'wb_sunny',
      alerts: 'warning',
      orders: 'shopping_cart'
    };
    return icons[type] || 'notifications';
  }

  markAsRead(notification: any): void {
    notification.read = true;
  }

  markAllRead(): void {
    this.notifications.forEach(n => n.read = true);
  }

  deleteNotification(notification: any): void {
    const index = this.notifications.indexOf(notification);
    if (index > -1) {
      this.notifications.splice(index, 1);
    }
  }
}

import { Component } from '@angular/core';

@Component({
  selector: 'app-order-list',
  templateUrl: './order-list.component.html',
  styleUrls: ['./order-list.component.scss']
})
export class OrderListComponent {
  activeTab = 'all';

  orders = [
    {
      id: '10234',
      date: 'Dec 15, 2023',
      status: 'Pending',
      items: [
        { name: 'Cabbages', quantity: 20, price: 280, image: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=100' }
      ],
      sellerName: 'George Anderson',
      location: 'Texas, USA',
      sellerImage: 'https://i.pravatar.cc/150?img=12',
      subtotal: 5600,
      delivery: 200,
      total: 5800,
      tracking: [
        { title: 'Order Placed', time: 'Dec 15, 10:30 AM', completed: true },
        { title: 'Order Confirmed', time: 'Dec 15, 11:00 AM', completed: true },
        { title: 'Preparing for Dispatch', time: 'Expected: Dec 16', completed: false },
        { title: 'Out for Delivery', time: 'Expected: Dec 17', completed: false },
        { title: 'Delivered', time: 'Expected: Dec 18', completed: false }
      ]
    },
    {
      id: '10233',
      date: 'Dec 12, 2023',
      status: 'Completed',
      items: [
        { name: 'Tomatoes', quantity: 50, price: 160, image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=100' }
      ],
      sellerName: 'George Anderson',
      location: 'Iowa, USA',
      sellerImage: 'https://i.pravatar.cc/150?img=12',
      subtotal: 8000,
      delivery: 300,
      total: 8300,
      tracking: []
    },
    {
      id: '10232',
      date: 'Dec 10, 2023',
      status: 'Completed',
      items: [
        { name: 'Corn', quantity: 40, price: 120, image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=100' }
      ],
      sellerName: 'Amanda Haydon',
      location: 'Missouri, USA',
      sellerImage: 'https://i.pravatar.cc/150?img=45',
      subtotal: 4800,
      delivery: 150,
      total: 4950,
      tracking: []
    },
    {
      id: '10231',
      date: 'Dec 8, 2023',
      status: 'Cancelled',
      items: [
        { name: 'Wheat', quantity: 100, price: 2500, image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=100' }
      ],
      sellerName: 'Rajesh Kumar',
      location: 'Delhi, India',
      sellerImage: 'https://i.pravatar.cc/150?img=33',
      subtotal: 250000,
      delivery: 1000,
      total: 251000,
      tracking: []
    }
  ];

  get filteredOrders() {
    if (this.activeTab === 'all') {
      return this.orders;
    }
    return this.orders.filter(order => order.status.toLowerCase() === this.activeTab);
  }

  cancelOrder(orderId: string): void {
    const order = this.orders.find(o => o.id === orderId);
    if (order) {
      order.status = 'Cancelled';
    }
  }

  viewDetails(orderId: string): void {
    console.log('View details for order:', orderId);
  }
}

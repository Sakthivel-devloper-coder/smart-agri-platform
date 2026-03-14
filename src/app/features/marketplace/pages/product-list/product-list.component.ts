import { Component } from '@angular/core';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent {
  activeTab = 'sellers';
  searchQuery = '';
  showCart = false;
  showDiscount = false;
  deliveryMethod = 'pickup';
  viewMode = 'buy';
  totalSold = 45;
  totalRevenue = 125000;
  
  buyers = [
    {
      name: 'Rajesh Kumar',
      location: 'Delhi, India',
      product: 'Wheat',
      quantity: 100,
      budget: 2500,
      image: 'https://i.pravatar.cc/150?img=33'
    },
    {
      name: 'Priya Sharma',
      location: 'Mumbai, India',
      product: 'Rice',
      quantity: 200,
      budget: 3000,
      image: 'https://i.pravatar.cc/150?img=47'
    },
    {
      name: 'Amit Patel',
      location: 'Gujarat, India',
      product: 'Cotton',
      quantity: 50,
      budget: 5000,
      image: 'https://i.pravatar.cc/150?img=15'
    }
  ];
  
  products = [
    {
      name: 'Cabbages',
      quantity: 20,
      price: 280,
      sellerName: 'George Anderson',
      location: 'Texas, USA',
      sellerImage: 'https://i.pravatar.cc/150?img=12',
      image: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=300',
      showAdd: false
    },
    {
      name: 'Corn',
      quantity: 40,
      price: 120,
      sellerName: 'Amanda Haydon',
      location: 'Missouri, USA',
      sellerImage: 'https://i.pravatar.cc/150?img=45',
      image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=300',
      showAdd: false
    },
    {
      name: 'Tomatoes',
      quantity: 50,
      price: 160,
      sellerName: 'George Anderson',
      location: 'Iowa, USA',
      sellerImage: 'https://i.pravatar.cc/150?img=12',
      image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300',
      showAdd: true
    }
  ];
  
  cartItems = [
    {
      name: 'Pine Box Full Of Fresh Vegetables',
      description: 'SRF Fresh / 6 OJ.',
      price: 58.00,
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=100'
    }
  ];
  
  myListings = [
    {
      name: 'Wheat',
      quantity: 150,
      price: 2500,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300'
    },
    {
      name: 'Rice',
      quantity: 200,
      price: 3200,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300'
    },
    {
      name: 'Tomatoes',
      quantity: 50,
      price: 160,
      status: 'Sold',
      image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300'
    }
  ];
  
  addToCart(product: any): void {
    this.showCart = true;
  }
}

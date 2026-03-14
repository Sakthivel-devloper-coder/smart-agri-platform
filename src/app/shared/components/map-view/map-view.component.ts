import { Component, Input, OnInit, AfterViewInit } from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-map-view',
  templateUrl: './map-view.component.html',
  styleUrls: ['./map-view.component.scss']
})
export class MapViewComponent implements AfterViewInit {
  @Input() latitude: number = 28.6139;
  @Input() longitude: number = 77.2090;
  @Input() zoom: number = 13;
  @Input() markers: any[] = [];
  
  private map?: L.Map;

  ngAfterViewInit() {
    this.initMap();
  }

  private initMap() {
    this.map = L.map('map').setView([this.latitude, this.longitude], this.zoom);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);

    if (this.markers.length > 0) {
      this.markers.forEach(marker => {
        L.marker([marker.lat, marker.lng])
          .addTo(this.map!)
          .bindPopup(marker.popup || '');
      });
    } else {
      L.marker([this.latitude, this.longitude]).addTo(this.map);
    }
  }
}

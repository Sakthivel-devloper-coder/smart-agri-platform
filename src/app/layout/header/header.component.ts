import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  @Output() toggleSidenav = new EventEmitter<void>();
  selectedLanguage = 'en';
  isDarkMode = false;
  
  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
  }
}

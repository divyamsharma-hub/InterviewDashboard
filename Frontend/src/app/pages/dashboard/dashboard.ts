
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';







@Component({
  selector: 'app-dashboard',
  standalone:true,
    imports: [CommonModule],    
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {

  // Track which view is active
  showMainContent = true;
  showDetailPage = false;

  // Called when "View Detail" button is clicked
  viewDetail() {
    this.showMainContent = false;
    this.showDetailPage = true;
  }

  // Called when "Back" button is clicked
  
    showM3 = false;

  openM3() {
    this.showM3 = true;
  }
    goBack() {
    this.showM3 = false;
  }
      isOpen = false;
  selected: string = 'Select';
  options: string[] = ['1', '2', '3', '4'];

  toggleDropdown() {
    this.isOpen = !this.isOpen;
  }

  selectOption(option: string) {
    this.selected = option;
    this.isOpen = false;
  }
    isCustomOpen = false;
  customSelected: string = 'Choose option';
  customOptions: string[] = ['Apple', 'Banana', 'Orange', 'Mango'];

  toggleCustomDropdown() {
    this.isCustomOpen = !this.isCustomOpen;
  }

  selectCustomOption(option: string) {
    this.customSelected = option;
    this.isCustomOpen = false;
  }
}





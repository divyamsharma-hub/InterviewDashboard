import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';


@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student.html',
  styleUrl: './student.css'
})
export class Student {
  currentView: 'page' | 'inter' | 'sessions' | 'm2' = 'page';

  goToPerformance() {
    this.currentView = 'inter';
  }

  goToSessions() {
    this.currentView = 'sessions';
  }

  goToM2() {
    this.currentView = 'm2';
  }

  goBackToPage() {
    this.currentView = 'page';
  }

  goBackToPerformance() {
    this.currentView = 'inter';
  }

  goBackToSessions() {
    this.currentView = 'sessions';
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
    steps = ['1', '2', '3', '4','5','6','7','9','10']; // or however many steps you want
  activeIndex = -1; // no step active initially

  setActiveStep(index: number) {
    this.activeIndex = index;
  }

  isStepActive(index: number): boolean {
    return index <= this.activeIndex;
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

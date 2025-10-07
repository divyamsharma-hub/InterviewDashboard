import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-knowledge',
  imports: [CommonModule],
  templateUrl: './knowledge.html',
  styleUrl: './knowledge.css'
})
export class Knowledge {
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
}

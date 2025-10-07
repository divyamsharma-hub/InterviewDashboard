import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-profiler',
  imports: [CommonModule],
  templateUrl: './profiler.html',
  styleUrl: './profiler.css'
})
export class Profiler {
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

    activePanel: 'a' | 'b' = 'a'; 

  showPanelA() {
    this.activePanel = 'a';
  }

  showPanelB() {
    this.activePanel = 'b';
  }

}

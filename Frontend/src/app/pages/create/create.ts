import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create',
  standalone: true,            
  imports: [CommonModule],
  templateUrl: './create.html',
  styleUrls: ['./create.css']  
})
export class Create {
  @Output() back = new EventEmitter<void>(); 
  currentStep: number = 1;

  
  goBack() {
    this.back.emit();
  }

 
  isOpen = false;
  selected: string = 'Select Domain';
  options: string[] = ['1', '2', '3', '4'];

  toggleDropdown() {
    this.isOpen = !this.isOpen;
  }

  selectOption(option: string) {
    this.selected = option;
    this.isOpen = false;
  }


  isCustomOpen = false;
  customSelected: string = 'Select Interview Type';
  customOptions: string[] = ['1', '2', '3', '4'];

  toggleCustomDropdown() {
    this.isCustomOpen = !this.isCustomOpen;
  }

  selectCustomOption(option: string) {
    this.customSelected = option;
    this.isCustomOpen = false;
  }

 
  goNextStep(): void {
    this.currentStep = 2;
  }

  goPrevStep(): void {
    this.currentStep = 1;
  }
}


 
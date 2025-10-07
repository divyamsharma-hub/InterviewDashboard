import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';


@Component({
  selector: 'app-cohort',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cohort.html',
  styleUrl: './cohort.css'
})
export class Cohort {
  showMainCohort = false;

  openMainCohort() {
    this.showMainCohort = true;
  }

  goBack() {
    this.showMainCohort = false;
  }

}

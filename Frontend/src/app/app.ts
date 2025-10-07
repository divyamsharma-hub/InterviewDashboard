import { Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Sidebar } from './layout/sidebar/sidebar';
import { DashboardComponent } from "./pages/dashboard/dashboard";
import {Header} from "./layout/header/header"
import { Cohort } from "./pages/cohort/cohort";
import { CommonModule } from '@angular/common';
import { Create } from './pages/create/create';

// import { Knowledge } from './pages/knowledge/knowledge';
// import { Dashboard } from "./pages/dashboard/dashboard";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Sidebar, Header, CommonModule,Create],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  showSidebar = signal(true);
  showCreatePage = signal(false);
  showCreateButton = signal(true);
  

  goToCreate() {
    this.showSidebar.set(false);
    this.showCreatePage.set(true);
    this.showCreateButton.set(false);
    
  }

  backToDashboard() {
    this.showSidebar.set(true);
    this.showCreatePage.set(false);
    this.showCreateButton.set(true);
  }

  isSidebarCollapsed = false; 
  toggleSidebar() {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }

}





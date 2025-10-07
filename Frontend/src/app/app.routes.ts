import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { Cohort } from './pages/cohort/cohort';
import { Knowledge } from './pages/knowledge/knowledge';
import { Profiler } from './pages/profiler/profiler';
import { Settings } from './pages/settings/settings';
import { Student } from './pages/student/student';
import { Next } from './pages/next/next';
import { Create } from './pages/create/create';
import { NgModule } from '@angular/core';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: DashboardComponent },
    { path: 'cohort', component: Cohort },
    { path: 'student', component: Student },
    { path: 'profiler', component: Profiler },
    // { path: 'Knowledge', component: Knowledge },
    {path: 'knowledge', component: Knowledge},
    { path: 'settings', component: Settings },
      { path: 'next', component: Next },
      {path: 'create', component: Create},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}



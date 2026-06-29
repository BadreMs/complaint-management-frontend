import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login';
import { DashboardComponent } from './features/dashboard/dashboard';
import { ComplaintListComponent } from './features/complaints/complaint-list/complaint-list';
import { ComplaintFormComponent } from './features/complaints/complaint-form/complaint-form';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'complaints', component: ComplaintListComponent },
  { path: 'complaints/new', component: ComplaintFormComponent },
];

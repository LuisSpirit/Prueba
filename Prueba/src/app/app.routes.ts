import { Routes } from '@angular/router';
import { LoginComponent } from './login.component';
import { DashboardComponent } from './dashboard.component';
import { DetailComponent } from './detail.component';
import { FormComponent } from './form.component';
import { authGuard } from './guards/auth.guard';

export const appRoutes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'detail/:id', component: DetailComponent, canActivate: [authGuard] },
  { path: 'create', component: FormComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];

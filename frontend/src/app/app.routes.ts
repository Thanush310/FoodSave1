import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { DonorDashboard } from './donor-dashboard/donor-dashboard';
import { DonateFood } from './donate-food/donate-food';
import { FindFood } from './find-food/find-food';
import { NgoDashboard } from './ngo-dashboard/ngo-dashboard';
export const routes: Routes = [
  { path: 'ngo-dashboard', component: NgoDashboard },
  { path: 'find-food', component: FindFood },
  {path: 'donor-dashboard',component: DonorDashboard},
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  {path: 'donate-food', component: DonateFood}
];
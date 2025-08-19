import { Routes } from '@angular/router';
import { Login } from './login';
import { HomeComponent } from './home';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'login', component: Login },
  { path: 'home', component: HomeComponent },
  { path: '**', redirectTo: '' }
];

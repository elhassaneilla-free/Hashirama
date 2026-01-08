import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Reserve } from './pages/reserve/reserve';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'reserve', component: Reserve }
];

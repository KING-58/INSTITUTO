import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'instituto', pathMatch: 'full' },
  { path: 'instituto', loadChildren: () => import('./instituto/instituto-module').then(m => m.InstitutoModule) }
];

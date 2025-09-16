import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { PaginaPrincipalComponent } from './pagina-principal/pagina-principal';



const routes: Routes = [
  { path: '', component: PaginaPrincipalComponent }  
];

@NgModule({
  imports: [
    RouterModule.forChild(routes),
    PaginaPrincipalComponent 
  ],
  exports: [RouterModule]
})
export class InstitutoModule { }

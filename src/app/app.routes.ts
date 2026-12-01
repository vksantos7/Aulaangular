import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Clientes } from './pages/clientes/clientes';
import { Cadastar } from './pages/cadastar/cadastar';

export const routes: Routes = [
  { path: '', component: Home, title: 'Início | BlueDesk' },
  { path: 'clientes', component: Clientes, title: 'Clientes | BlueDesk' },
  { path: 'cadastro/:id', component: Cadastar, title: 'Editar cadastro | BlueDesk' },
  { path: 'cadastro', component: Cadastar, title: 'Novo cadastro | BlueDesk' },
  { path: 'cadastar', redirectTo: 'cadastro' },
  { path: '**', redirectTo: '' },
];

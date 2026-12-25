import { Routes } from '@angular/router';
import { Accounts } from './pages/accounts/accounts';
import { Categories } from './pages/categories/categories';
import { Dashboard } from './pages/dashboard/dashboard';
import { Transactions } from './pages/transactions/transactions';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'transacciones', component: Transactions },
  { path: 'cuentas', component: Accounts },
  { path: 'categorias', component: Categories },
  { path: '**', redirectTo: '' },
];

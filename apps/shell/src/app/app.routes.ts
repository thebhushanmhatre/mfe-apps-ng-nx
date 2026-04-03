import { WelcomePage } from './welcome-page/welcome-page';
import { Route } from '@angular/router';
import { RegisterForm } from './register-form/register-form';

export const appRoutes: Route[] = [
  {
    path: 'dashboard',
    loadChildren: () => import('dashboard/Routes').then((m) => m!.remoteRoutes),
  },
  {
    path: 'counter',
    loadComponent: () => import('dashboard/Counter').then((m) => m.CounterApp),
  },
  {
    path: 'register',
    component: RegisterForm,
  },
  {
    path: '',
    component: WelcomePage,
  },
  {
    path: 'transfer-list',
    loadComponent: () =>
      import('./transfer-list/transfer-list').then((m) => m.TransferList),
  },
];

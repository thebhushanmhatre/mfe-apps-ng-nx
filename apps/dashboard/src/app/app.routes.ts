import { Route } from '@angular/router';
import { CounterApp } from './counter-app/counter-app';

export const appRoutes: Route[] = [
  {
    path: '',
    loadChildren: () =>
      import('./remote-entry/entry.routes').then((m) => m.remoteRoutes),
  },
  {
    path: 'counter',
    component: CounterApp,
  },
];

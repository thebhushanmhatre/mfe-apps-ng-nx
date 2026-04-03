import { Route } from '@angular/router';
import { RemoteEntry } from './entry';
import { CounterApp } from '../counter-app/counter-app';

export const remoteRoutes: Route[] = [
  { path: '', component: RemoteEntry },
  { path: 'counter', component: CounterApp },
];
 
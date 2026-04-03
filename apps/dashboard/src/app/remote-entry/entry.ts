import { Component } from '@angular/core';
import { DashboardWelcome } from './dashboard-welcome';

@Component({
  imports: [DashboardWelcome],
  selector: 'app-dashboard-entry',
  template: `<dashboard-welcome></dashboard-welcome>`,
})
export class RemoteEntry {}

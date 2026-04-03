import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'dashboard-welcome',
  imports: [CommonModule, RouterLink],
  template: `
    <div class="wrapper">
      <div class="container">
        <!--  WELCOME  -->
        <div id="welcome">
          <h1>Dashboard</h1>
          <ol>
            <li><a routerLink="counter">Counter App</a></li>
          </ol>
        </div>
      </div>
    </div>
  `,
  styles: [],
  encapsulation: ViewEncapsulation.None,
})
export class DashboardWelcome {}

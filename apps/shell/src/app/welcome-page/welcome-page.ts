import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-welcome-page',
  imports: [CommonModule, RouterLink],
  template: `
    <div class="wrapper">
      <div class="container">
        <!--  WELCOME  -->
        <div id="welcome">
          <h1>Welcome 👋</h1>
          <h2>
            Hi buddy, Register yourself <a routerLink="register">here</a> !!
          </h2>
        </div>
      </div>
    </div>
  `,
  styles: [],
  encapsulation: ViewEncapsulation.None,
})
export class WelcomePage {}

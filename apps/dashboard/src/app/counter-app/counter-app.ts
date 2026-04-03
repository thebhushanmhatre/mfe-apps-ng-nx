import { Component } from '@angular/core';

@Component({
  selector: 'dashboard-counter-app',
  imports: [],
  templateUrl: './counter-app.html',
  styleUrl: './counter-app.css',
})
export class CounterApp {
  count =  0

  increment () {
    this.count += 1;
  }

  decrement () {
    this.count -= 1;
  }

  reset () {
    this.count = 0
  }

}


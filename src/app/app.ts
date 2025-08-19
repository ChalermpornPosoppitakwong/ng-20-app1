import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {
  public title = 'ng-20-app1';
  private counter = 0;

  ngOnInit(): void {
    this.initializeApp();
  }

  ngOnDestroy(): void {
    this.cleanupApp();
  }

  initializeApp(): void {
    this.counter = 0;
  }

  cleanupApp(): void {
    this.counter = 0;
  }

  incrementCounter(): number {
    return ++this.counter;
  }

  getCounterValue(): number {
    return this.counter;
  }
}

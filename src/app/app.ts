import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  public title = 'ng-20-app1';
  private _initialized = false;

  constructor() {
    this._initialized = true;
  }

  public updateTitle(newTitle: string): void {
    this.title = newTitle;
  }

  public getTitleLength(): number {
    return this.title.length;
  }

  public getFormattedTitle(): string {
    return `Hello, ${this.title}`;
  }

  public resetTitle(): void {
    this.title = 'ng-20-app1';
  }

  public isDefaultTitle(): boolean {
    return this.title === 'ng-20-app1';
  }

  public isInitialized(): boolean {
    return this._initialized;
  }

  public getTitleWords(): string[] {
    return this.title.split(' ');
  }

  public getTitleWordCount(): number {
    return this.getTitleWords().length;
  }

  public capitalizeTitle(): void {
    this.title = this.title.toUpperCase();
  }

  public lowercaseTitle(): void {
    this.title = this.title.toLowerCase();
  }

  public reverseTitle(): void {
    this.title = this.title.split('').reverse().join('');
  }
}

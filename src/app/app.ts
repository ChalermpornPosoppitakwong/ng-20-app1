import { Component, OnInit, ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App implements OnInit {
  private readonly authService = inject(AuthService);
  
  readonly title = 'Budget Prep. Tool';

  ngOnInit(): void {
    // Check if user is already authenticated on app startup
    this.authService.checkAuthStatus();
  }
}

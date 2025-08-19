import { ChangeDetectionStrategy, Component, signal, inject, computed } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { LoginCredentials } from '../../shared/interfaces';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule]
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  
  // Form state
  protected readonly username = signal('');
  protected readonly password = signal('');
  protected readonly showPassword = signal(false);
  
  // Auth state from service
  protected readonly isLoading = this.authService.isLoading;
  protected readonly error = this.authService.error;
  
  // Computed properties
  protected readonly isFormValid = computed(() => 
    this.username().trim().length > 0 && this.password().trim().length > 0
  );

  protected readonly buttonText = computed(() => 
    this.isLoading() ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'
  );

  updateUsername(value: string): void {
    this.username.set(value);
    this.authService.clearError();
  }

  updatePassword(value: string): void {
    this.password.set(value);
    this.authService.clearError();
  }

  togglePasswordVisibility(): void {
    this.showPassword.update(show => !show);
  }

  async onLogin(): Promise<void> {
    if (!this.isFormValid()) {
      return;
    }

    const credentials: LoginCredentials = {
      username: this.username(),
      password: this.password()
    };

    const success = await this.authService.login(credentials);
    
    if (success) {
      await this.router.navigate(['/home']);
    }
  }

  onUsernameChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.updateUsername(target.value);
  }

  onPasswordChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.updatePassword(target.value);
  }
}

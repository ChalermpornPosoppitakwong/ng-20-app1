import { ChangeDetectionStrategy, Component, signal, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl: './login.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login {
  private readonly router = inject(Router);
  
  protected readonly username = signal('');
  protected readonly password = signal('');
  protected readonly showPassword = signal(false);

  updateUsername(value: string) {
    this.username.set(value);
  }

  updatePassword(value: string) {
    this.password.set(value);
  }

  togglePasswordVisibility() {
    this.showPassword.update(show => !show);
  }

  async onLogin() {
    const username = this.username();
    const password = this.password();
    
    if (!username || !password) {
      alert('กรุณากรอกรหัสผู้ใช้และรหัสผ่าน');
      return;
    }
    
    console.log('Login attempt:', { username, password });
    
    // Simple validation - in real app, this would be an API call
    if (username && password) {
      // Navigate to home page after successful login
      await this.router.navigate(['/home']);
    } else {
      alert('รหัสผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
    }
  }
}
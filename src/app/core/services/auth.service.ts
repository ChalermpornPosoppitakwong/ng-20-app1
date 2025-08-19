import { Injectable, signal, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { User, LoginCredentials, AuthState } from '../../shared/interfaces';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly router = inject(Router);
  
  // Private signals for state management
  private readonly _user = signal<User | null>(null);
  private readonly _isLoading = signal(false);
  private readonly _error = signal<string | null>(null);
  
  // Public computed properties
  readonly user = this._user.asReadonly();
  readonly isLoading = this._isLoading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly isAuthenticated = computed(() => this._user() !== null);
  
  // Public computed auth state
  readonly authState = computed<AuthState>(() => ({
    user: this._user(),
    isAuthenticated: this.isAuthenticated(),
    isLoading: this._isLoading(),
    error: this._error()
  }));

  async login(credentials: LoginCredentials): Promise<boolean> {
    this._isLoading.set(true);
    this._error.set(null);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simple validation - in real app, this would be an API call
      if (!credentials.username || !credentials.password) {
        throw new Error('กรุณากรอกรหัสผู้ใช้และรหัสผ่าน');
      }
      
      // Mock user data - replace with actual API response
      const user: User = {
        id: '1',
        username: credentials.username,
        email: `${credentials.username}@example.com`,
        role: 'user'
      };
      
      this._user.set(user);
      this._isLoading.set(false);
      
      // Store in localStorage for persistence
      localStorage.setItem('currentUser', JSON.stringify(user));
      
      return true;
    } catch (error) {
      this._error.set(error instanceof Error ? error.message : 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ');
      this._isLoading.set(false);
      return false;
    }
  }

  async logout(): Promise<void> {
    this._user.set(null);
    this._error.set(null);
    localStorage.removeItem('currentUser');
    await this.router.navigate(['/login']);
  }

  // Check if user is already logged in (on app initialization)
  checkAuthStatus(): void {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        this._user.set(user);
      } catch {
        localStorage.removeItem('currentUser');
      }
    }
  }

  // Clear any errors
  clearError(): void {
    this._error.set(null);
  }
}

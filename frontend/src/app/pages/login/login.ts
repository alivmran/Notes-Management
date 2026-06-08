import { Component, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html'
})
export class Login {
  credentials = { email: '', password: '' };
  error = '';

  constructor(
    private authService: AuthService, 
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  onSubmit(): void {
    if (!this.credentials.email || !this.credentials.password) {
      this.error = 'Email and password are required.';
      return;
    }
    this.authService.login(this.credentials).subscribe({
      next: () => {
        this.ngZone.run(() => this.router.navigate(['/']));
      },
      error: (err) => {
        this.error = err.error?.message || 'Login failed';
        this.cdr.detectChanges();
      }
    });
  }
}

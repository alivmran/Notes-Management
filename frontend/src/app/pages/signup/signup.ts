import { Component, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './signup.html'
})
export class Signup {
  user = { email: '', password: '' };
  error = '';

  constructor(
    private authService: AuthService, 
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  onSubmit(): void {
    if (!this.user.email || !this.user.password) {
      this.error = 'Email and password are required.';
      return;
    }
    if (this.user.password.length < 6) {
      this.error = 'Password must be at least 6 characters.';
      return;
    }
    this.authService.register(this.user).subscribe({
      next: () => {
        this.ngZone.run(() => this.router.navigate(['/']));
      },
      error: (err) => {
        this.error = err.error?.message || 'Registration failed';
        this.cdr.detectChanges();
      }
    });
  }
}

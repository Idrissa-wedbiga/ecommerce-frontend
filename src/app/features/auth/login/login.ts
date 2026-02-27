import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html'
})
export class Login {
  auth = inject(AuthService);
  router = inject(Router);

  credentials = { email: '', password: '' };
  loading = signal(false);
  error = signal('');

  onSubmit() {
    this.loading.set(true);
    this.error.set('');

    this.auth.login(this.credentials).subscribe({
      next: () => this.router.navigate(['/products']),
      error: (err) => {
        this.error.set('Email ou mot de passe incorrect');
        this.loading.set(false);
      }
    });
  }
}
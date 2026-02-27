import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  auth = inject(AuthService);
  router = inject(Router);

  form = {
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    role: 'client' as 'client' | 'vendeur' | 'livreur'
  };

  loading = signal(false);
  error = signal('');

  onSubmit() {
    this.loading.set(true);
    this.error.set('');

    this.auth.register(this.form).subscribe({
      next: () => this.router.navigate(['/auth/login']),
      error: (err) => {
        this.error.set('Erreur lors de l\'inscription');
        this.loading.set(false);
      }
    });
  }
}

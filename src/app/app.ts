import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/components/navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,Navbar],
  //templateUrl: './app.html',
  //styleUrl: './app.scss'
  template: `
    <app-navbar />
    <main class="container py-4">
      <router-outlet />
    </main>
    `
})
export class App {
  protected readonly title = signal('ecommerce-frontend');
}

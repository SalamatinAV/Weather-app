import { Component, effect, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { NetworkService } from './shared/services/network.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('weather-app');
  private readonly network = inject(NetworkService);
  private readonly router = inject(Router);

  constructor() {
    effect(() => {
      const isOnline = this.network.online();
      const currentUrl = this.router.url;
      if (!isOnline && currentUrl !== '/no-internet') this.router.navigate(['/no-internet']);
      if (isOnline && currentUrl === '/no-internet') this.router.navigate(['/weather']);
    });
  }
}

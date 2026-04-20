import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WeatherApiService } from '../../../../shared/services/weather-api.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  private readonly weather = inject(WeatherApiService);
  public readonly loading = signal<boolean>(false);

  public reload(): void {
    this.loading.set(true);
    this.weather.reload();
    setTimeout(() => this.loading.set(false), 1000);
  }
}

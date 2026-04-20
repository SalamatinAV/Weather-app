import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Header } from './components/header/header';
import { CurrentWeather } from './components/current-weather/current-weather';
import { InfoWeather } from './components/info-weather/info-weather';
import { HourlyWeather } from './components/hourly-weather/hourly-weather';
import { WeatherByDay } from './components/weather-by-day/weather-by-day';
import { AstroWeather } from './components/astro-weather/astro-weather';
import { WeatherApiService } from '../../shared/services/weather-api.service';

@Component({
  selector: 'app-weather',
  imports: [Header, CurrentWeather, InfoWeather, HourlyWeather, WeatherByDay, AstroWeather],
  templateUrl: './weather.html',
  styleUrl: './weather.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Weather {
  public readonly weather = inject(WeatherApiService);
}

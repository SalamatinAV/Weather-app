import { computed, inject, Injectable } from '@angular/core';
import { LocalityDataService } from './locality-data.service';
import { httpResource } from '@angular/common/http';
import { WeatherApiModel } from '../models/weather-api.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class WeatherApiService {
  private readonly locality = inject(LocalityDataService);

  private lastReload = 0;

  private shouldReload(): boolean {
    const now = Date.now();
    if (now - this.lastReload < 30_000) return false;
    this.lastReload = now;
    return true;
  }

  constructor() {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && this.shouldReload()) this.reload();
    });
  }

  private readonly getWeatherApi = httpResource<WeatherApiModel>(() => {
    const city = this.locality.currentCity();
    if (!city) return undefined;
    return {
      url: 'https://api.weatherapi.com/v1/forecast.json',
      params: {
        key: environment.weatherApiKey,
        q: `${city.lat},${city.lon}`,
        days: 3,
        aqi: 'yes',
        lang: 'ru',
      },
    };
  });

  public reload(): void {
    this.getWeatherApi.reload();
  }

  public readonly weatherData = computed<WeatherApiModel | undefined>(() => {
    const name = this.locality.currentCity()?.name;
    const weather = this.getWeatherApi.value();

    if (!weather) return undefined;

    return {
      ...weather,
      location: {
        ...weather.location,
        name: name || weather.location.name,
      },
    };
  });
}

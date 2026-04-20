import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { WeatherApiService } from '../../../../shared/services/weather-api.service';
import { DatePipe } from '@angular/common';
import { WeatherUtilsService } from '../../../../shared/services/weather-utils.service';
import { ForecastdayModel } from '../../../../shared/models/weather-api.model';

@Component({
  selector: 'app-weather-by-day',
  imports: [DatePipe],
  templateUrl: './weather-by-day.html',
  styleUrl: './weather-by-day.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeatherByDay {
  private readonly weatherApi = inject(WeatherApiService);
  public readonly utils = inject(WeatherUtilsService);

  public readonly days = computed<ForecastdayModel[] | undefined>(
    () => this.weatherApi.weatherData()?.forecast.forecastday,
  );
}

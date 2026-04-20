import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import {
  CurrentModel,
  ForecastModel,
  LocationModel,
} from '../../../../shared/models/weather-api.model';
import { WeatherApiService } from '../../../../shared/services/weather-api.service';

@Component({
  selector: 'app-current-weather',
  imports: [],
  templateUrl: './current-weather.html',
  styleUrl: './current-weather.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CurrentWeather {
  private readonly weatherApi = inject(WeatherApiService);

  public readonly location = computed<LocationModel | undefined>(
    () => this.weatherApi.weatherData()?.location,
  );
  public readonly current = computed<CurrentModel | undefined>(
    () => this.weatherApi.weatherData()?.current,
  );
  public readonly forecast = computed<ForecastModel | undefined>(
    () => this.weatherApi.weatherData()?.forecast,
  );

  public readonly max_t = computed(() => this.forecast()?.forecastday[0].day.maxtemp_c);
  public readonly min_t = computed(() => this.forecast()?.forecastday[0].day.mintemp_c);
}

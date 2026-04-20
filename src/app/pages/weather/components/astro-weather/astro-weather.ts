import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { WeatherApiService } from '../../../../shared/services/weather-api.service';
import { AstroModel } from '../../../../shared/models/weather-api.model';
import { DatePipe } from '@angular/common';
import { WeatherUtilsService } from '../../../../shared/services/weather-utils.service';

@Component({
  selector: 'app-astro-weather',
  imports: [DatePipe],
  templateUrl: './astro-weather.html',
  styleUrl: './astro-weather.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AstroWeather {
  private readonly weatherApi = inject(WeatherApiService);
  private readonly utils = inject(WeatherUtilsService);

  public readonly astro = computed<AstroModel | undefined>(() => {
    const weather = this.weatherApi.weatherData()?.forecast;
    return weather ? weather.forecastday[0].astro : undefined;
  });

  public date(): Date {
    const date = this.weatherApi.weatherData()?.location.localtime ?? '';
    return this.utils.date(date);
  }

  public moonIllumination(): string {
    const today = this.astro()?.moon_illumination;
    const tomorrow = this.weatherApi.weatherData()?.forecast.forecastday[1].astro.moon_illumination;
    if (today === undefined || tomorrow === undefined) return '';
    return today > tomorrow ? 'pi pi-sort-down-fill' : 'pi pi-sort-up-fill';
  }

  public timeFormat(time?: string): string {
    if (!time) return '--:--';

    let [hours, rest] = time.split(':');
    if (!rest) return '—';

    const isPM = rest.includes('PM');
    const isAM = rest.includes('AM');
    let h = parseInt(hours, 10);

    if (isPM && h !== 12) h += 12;
    else if (isAM && h === 12) h = 0;

    const formattedHours = h.toString().padStart(2, '0');
    const minutes = rest.replace('AM', '').replace('PM', '').trim();

    return `${formattedHours}:${minutes}`;
  }

  public lengthOfDay(): string {
    const sunrise = this.astro()?.sunrise;
    const sunset = this.astro()?.sunset;

    if (!sunrise || !sunset) return '';

    const getMinutes = (timeStr: string) => {
      const [h, m] = this.timeFormat(timeStr).split(':').map(Number);
      return h * 60 + m;
    };

    const riseMinutes = getMinutes(sunrise);
    const setMinutes = getMinutes(sunset);

    const diff = setMinutes - riseMinutes;

    const hours = Math.floor(diff / 60);
    const minutes = diff % 60;

    return `${hours} ч ${minutes.toString().padStart(2, '0')} мин`;
  }
}

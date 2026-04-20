import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  HostListener,
  inject,
  ViewChild,
} from '@angular/core';
import { WeatherApiService } from '../../../../shared/services/weather-api.service';
import { DatePipe } from '@angular/common';
import { WeatherUtilsService } from '../../../../shared/services/weather-utils.service';
import { HourModel } from '../../../../shared/models/weather-api.model';

@Component({
  selector: 'app-hourly-weather',
  imports: [DatePipe],
  templateUrl: './hourly-weather.html',
  styleUrl: './hourly-weather.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HourlyWeather {
  private readonly weatherApi = inject(WeatherApiService);
  public readonly utils = inject(WeatherUtilsService);

  public readonly weatherOn24Hours = computed<HourModel[] | undefined>(() => {
    const localTime = this.weatherApi.weatherData()?.location.localtime.replace(' ', 'T') ?? '';
    const hour = new Date(localTime).getHours();
    const forecast = this.weatherApi.weatherData()?.forecast.forecastday;
    if (!forecast) return undefined;

    const today = forecast[0].hour.slice(hour);
    const tomorrow = forecast[1].hour.slice(0, hour);

    return [...today, ...tomorrow];
  });

  @ViewChild('Scroll', { static: false }) scroll!: ElementRef;

  @HostListener('wheel', ['$event'])
  public whell(ev: WheelEvent): void {
    const container = this.scroll.nativeElement;
    if (container.contains(ev.target)) {
      ev.preventDefault();
      container.scrollLeft += ev.deltaY * 2;
    }
  }
}

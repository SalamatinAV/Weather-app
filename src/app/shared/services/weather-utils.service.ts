import { Injectable } from '@angular/core';
import { DayModel } from '../models/weather-api.model';

@Injectable({
  providedIn: 'root',
})
export class WeatherUtilsService {
  private directions: { [key: string]: string } = {
    N: 'С',
    S: 'Ю',
    E: 'В',
    W: 'З',
    NE: 'СВ',
    NW: 'СЗ',
    SE: 'ЮВ',
    SW: 'ЮЗ',
    NNE: 'ССВ',
    NNW: 'ССЗ',
    SSE: 'ЮЮВ',
    SSW: 'ЮЮЗ',
    ENE: 'ВСВ',
    ESE: 'ВЮВ',
    WNW: 'ЗСЗ',
    WSW: 'ЗЮЗ',
  };

  public translateWindDir(windDir?: string): string {
    if (!windDir) return '';
    return this.directions[windDir];
  }

  public wind_ms(wind_km?: number): number | undefined {
    return wind_km ? parseFloat((wind_km / 3.6).toFixed(1)) : undefined;
  }

  public precipChance(data?: DayModel): number | undefined {
    if (!data) return undefined;
    const rain = data?.daily_chance_of_rain;
    const snow = data?.daily_chance_of_snow;
    if (rain === undefined || snow === undefined) return undefined;
    return Math.max(rain, snow);
  }

  public date(date: string): Date {
    return new Date(date);
  }
}

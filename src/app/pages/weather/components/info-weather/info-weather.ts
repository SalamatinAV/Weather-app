import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FieldsetModule } from 'primeng/fieldset';
import { WeatherApiService } from '../../../../shared/services/weather-api.service';
import { WeatherUtilsService } from '../../../../shared/services/weather-utils.service';

@Component({
  selector: 'app-info-weather',
  imports: [FieldsetModule],
  templateUrl: './info-weather.html',
  styleUrl: './info-weather.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InfoWeather {
  public readonly weatherApi = inject(WeatherApiService);
  public readonly utils = inject(WeatherUtilsService);

  public pressure_mmHg(pressure_mb?: number): number | undefined {
    return pressure_mb ? Math.round(pressure_mb * 0.75) : undefined;
  }

  public airQuality(epaIdx?: number): { color: string; text: string } | undefined {
    if (!epaIdx) return undefined;

    if (epaIdx === 1) return { color: '#4ade80', text: 'Чистый' };
    if (epaIdx === 2) return { color: '#facc15', text: 'Умеренный' };
    if (epaIdx === 3) return { color: '#fb923c', text: 'Риск для групп' };
    if (epaIdx === 4) return { color: '#f87171', text: 'Вредный' };
    if (epaIdx === 5) return { color: '#c084fc', text: 'Очень вредный' };
    return { color: '#7c2d12', text: 'Опасный' };
  }

  public indexUV(uv?: number): { color: string; text: string } | undefined {
    if (!uv) return undefined;
    const idxUV = Math.round(uv);
    if (idxUV <= 2) return { color: '#4ade80', text: 'Низкий' };
    if (idxUV <= 5) return { color: '#facc15', text: 'Умеренный' };
    if (idxUV <= 7) return { color: '#fb923c', text: 'Высокий' };
    if (idxUV <= 10) return { color: '#f87171', text: 'Очень высокий' };

    return { color: '#c084fc', text: 'Экстремальный' };
  }
}

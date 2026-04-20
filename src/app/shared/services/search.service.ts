import { httpResource } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { NominatimSearchModel } from '../models/nominatim-search.model';

@Injectable({
  providedIn: 'root',
})
export class SearchService {
  public readonly search = signal<string>('');

  public readonly searchCity = httpResource<NominatimSearchModel[]>(() => {
    const query = this.search();
    if (!query || query.trim().length === 0) return undefined;

    return {
      url: 'https://nominatim.openstreetmap.org/search?',
      params: {
        city: query,
        format: 'json',
      },
      headers: {
        'Accept-Language': 'ru-RU,ru;q=0.9',
      },
    };
  });
}

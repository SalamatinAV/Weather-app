import { Injectable } from '@angular/core';

type key = 'locality' | 'activeCity' | 'listCities' | 'checked';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  public getStorage<T>(key: key): T | null {
    const data = localStorage.getItem(key);
    if (!data) return null;
    return JSON.parse(data);
  }

  public setStorage<T>(key: key, data: T): void {
    localStorage.setItem(key, JSON.stringify(data));
  }

  public removeStorage(key: key): void {
    localStorage.removeItem(key);
  }
}

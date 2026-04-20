import { ChangeDetectionStrategy, Component, inject, OnDestroy } from '@angular/core';
import { InputGroup } from '../../shared/components/input-group/input-group';
import { SearchService } from '../../shared/services/search.service';
import { Router, RouterLink } from '@angular/router';
import { NominatimSearchModel } from '../../shared/models/nominatim-search.model';
import { LocalityModel } from '../../shared/models/locality.model';
import { LocalityDataService } from '../../shared/services/locality-data.service';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-search',
  imports: [InputGroup, RouterLink, ToastModule],
  templateUrl: './search.html',
  styleUrl: './search.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Search implements OnDestroy {
  private messageService = inject(MessageService);
  private readonly router = inject(Router);
  private readonly locality = inject(LocalityDataService);
  public readonly searchService = inject(SearchService);

  public addNewCity(city: NominatimSearchModel, ev: Event): void {
    if (ev) {
      ev.preventDefault();
      ev.stopPropagation();
    }

    const list = this.locality.listCities() ?? [];
    const isExist = list.some((item: LocalityModel) => item.place_id === city.place_id);
    if (isExist) {
      this.messageService.add({
        severity: 'warn',
        summary: 'ВНИМАНИЕ!!!',
        detail: 'Данный населенный пункт уже добавлен!',
      });
      return;
    }
    this.locality.addCityOnList(city);
    this.router.navigate(['/locality']);
  }

  ngOnDestroy(): void {
    this.searchService.search.set('');
  }
}

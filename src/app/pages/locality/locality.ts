import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CurrentLocation } from './components/current-location/current-location';
import { AddLocation } from './components/add-location/add-location';
import { Router } from '@angular/router';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { LocalityDataService } from '../../shared/services/locality-data.service';

@Component({
  selector: 'app-locality',
  imports: [CurrentLocation, AddLocation, ToastModule],
  templateUrl: './locality.html',
  styleUrl: './locality.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Locality {
  private messageService = inject(MessageService);
  private locality = inject(LocalityDataService);
  private route = inject(Router);

  public routerLinkWeather(): void {
    if (!this.locality.currentCity()) {
      this.messageService.add({
        severity: 'warn',
        summary: 'ВНИМАНИЕ!!!',
        detail: 'Добавьте населенный пункт!',
      });
      return;
    }

    this.route.navigate(['/weather']);
  }
}

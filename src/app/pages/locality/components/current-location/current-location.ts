import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { RadioButtonModule } from 'primeng/radiobutton';
import { LocalityDataService } from '../../../../shared/services/locality-data.service';
import { LocalityModel } from '../../../../shared/models/locality.model';
import { GeoService } from '../../../../shared/services/geo-service';
import { ReverseGeocodeService } from '../../../../shared/services/reverse-geocode.service';
import { ProgressBarModule } from 'primeng/progressbar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-current-location',
  imports: [ToggleSwitchModule, RadioButtonModule, FormsModule, ProgressBarModule],
  templateUrl: './current-location.html',
  styleUrl: './current-location.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CurrentLocation {
  public readonly geo = inject(GeoService);
  public readonly reverse = inject(ReverseGeocodeService);
  public readonly locality = inject(LocalityDataService);
  private readonly router = inject(Router);

  setSelectedCity(city: LocalityModel): void {
    this.locality.selectedCity(city);
    this.router.navigate(['/weather']);
  }
}

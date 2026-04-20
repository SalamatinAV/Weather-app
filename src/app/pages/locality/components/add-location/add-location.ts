import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { RadioButtonModule } from 'primeng/radiobutton';
import { LocalityModel } from '../../../../shared/models/locality.model';
import { LocalityDataService } from '../../../../shared/services/locality-data.service';

@Component({
  selector: 'app-add-location',
  imports: [RadioButtonModule, FormsModule, RouterLink],
  templateUrl: './add-location.html',
  styleUrl: './add-location.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddLocation {
  public readonly locality = inject(LocalityDataService);
  private readonly router = inject(Router);

  public deleteCity(city: LocalityModel): void {
    this.locality.deleteCityFromList(city);
  }

  public setSelectedCity(city: LocalityModel): void {
    this.locality.selectedCity(city);
    this.router.navigate(['/weather']);
  }
}

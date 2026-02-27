import { Component, Signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AppCard } from '@shared/ui/app-card/app-card';
import { AirportDetail } from '@features/airports/domain/interfaces/airport.interface';
import { AirportsFacade } from '@features/airports/data-access/facade/airports.facade';

@Component({
  selector: 'app-airport-detail-page',
  imports: [AppCard, MatProgressSpinnerModule, RouterLink],
  templateUrl: './airport-detail-page.html',
  styleUrl: './airport-detail-page.scss',
})
export class AirportDetailPage {
  private readonly facade = inject(AirportsFacade);

  readonly loadingDetail: Signal<boolean> = this.facade.loadingDetail;
  readonly selectedAirport: Signal<AirportDetail | null> = this.facade.selectedAirport;
  readonly error: Signal<string | null> = this.facade.error;
}

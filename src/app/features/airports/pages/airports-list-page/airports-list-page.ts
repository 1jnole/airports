import { Component, OnInit, Signal, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { Router } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AirportListItem } from '@features/airports/domain/interfaces/airport.interface';
import { AirportList } from '@features/airports/ui/airport-list/airport-list';
import { AirportsFacade } from '@features/airports/data-access/facade/airports.facade';

@Component({
  selector: 'app-airports-list-page',
  imports: [AirportList, MatProgressSpinnerModule, NgOptimizedImage],
  templateUrl: './airports-list-page.html',
  styleUrl: './airports-list-page.scss',
})
export class AirportsListPage implements OnInit {
  private readonly facade = inject(AirportsFacade);
  private readonly router = inject(Router);

  readonly airportsList: Signal<AirportListItem[]> = this.facade.airports;
  readonly loadingList: Signal<boolean> = this.facade.loadingList;
  readonly error: Signal<string | null> = this.facade.error;

  ngOnInit(): void {
    this.facade.loadAirports();
  }

  navigateToDetail(key: string): void {
    this.router.navigate(['/airports', key]);
  }
}

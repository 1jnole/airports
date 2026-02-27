import { Component, input, output } from '@angular/core';
import { AirportListItem } from '@features/airports/domain/interfaces/airport.interface';
import { AirportCard } from '@features/airports/ui/airport-card/airport-card';

@Component({
  selector: 'app-airport-list',
  imports: [AirportCard],
  templateUrl: './airport-list.html',
  styleUrl: './airport-list.scss',
})
export class AirportList {
  readonly airports = input.required<AirportListItem[]>();
  readonly airportSelected = output<string>();

  emitAirportSelect(key: string): void {
    this.airportSelected.emit(key);
  }
}

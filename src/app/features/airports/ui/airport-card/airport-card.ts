import { Component, input, output } from '@angular/core';
import { AirportListItem } from '@features/airports/domain/interfaces/airport.interface';

@Component({
  selector: 'app-airport-card',
  templateUrl: './airport-card.html',
  styleUrl: './airport-card.scss',
})
export class AirportCard {
  readonly airport = input.required<AirportListItem>();
  readonly cardClick = output<string>();

  onCardClick(): void {
    this.cardClick.emit(this.airport().key);
  }
}

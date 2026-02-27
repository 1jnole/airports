import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection, WritableSignal, signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { By } from '@angular/platform-browser';
import { AirportDetailPage } from './airport-detail-page';
import { AirportDetail } from '@features/airports/domain/interfaces/airport.interface';
import { AirportsFacade } from '@features/airports/data-access/facade/airports.facade';

interface MockAirportsFacade {
  loadingDetail: WritableSignal<boolean>;
  selectedAirport: WritableSignal<AirportDetail | null>;
  error: WritableSignal<string | null>;
}

describe('AirportDetailPage', () => {
  let fixture: ComponentFixture<AirportDetailPage>;
  let component: AirportDetailPage;
  let mockFacade: MockAirportsFacade;

  beforeEach(async () => {
    mockFacade = {
      loadingDetail: signal(false),
      selectedAirport: signal<AirportDetail | null>(null),
      error: signal<string | null>(null),
    };

    await TestBed.configureTestingModule({
      imports: [AirportDetailPage],
      providers: [provideZonelessChangeDetection(), provideRouter([]), { provide: AirportsFacade, useValue: mockFacade }],
    }).compileComponents();

    fixture = TestBed.createComponent(AirportDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should show spinner when loadingDetail() is true', async () => {
    mockFacade.loadingDetail.set(true);

    fixture.detectChanges();
    await fixture.whenStable();

    const main = fixture.debugElement.query(By.css('main.airport-detail-page'));
    expect(main.attributes['aria-busy']).toBe('true');

    expect(fixture.debugElement.query(By.css('.airport-detail-page__loading'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('mat-spinner'))).toBeTruthy();
  });

  it('should show airport detail when selectedAirport() has data', async () => {
    mockFacade.loadingDetail.set(false);
    mockFacade.error.set(null);

    const airport: AirportDetail = {
      key: 'MAD',
      name: 'Adolfo Suárez Madrid–Barajas',
      city: 'Madrid',
      country: 'Spain',
      owner: 'Aena',
      build: '1931',
      image: 'assets/img/Img.png',
    };

    mockFacade.selectedAirport.set(airport);

    fixture.detectChanges();
    await fixture.whenStable();

    const title = fixture.debugElement.query(By.css('#airport-detail-title'));
    expect(title.nativeElement.textContent).toContain(airport.name);

    const code = fixture.debugElement.query(By.css('.airport-detail-page__code'));
    expect(code.nativeElement.textContent).toContain('MAD');

    const meta = fixture.debugElement.query(By.css('.airport-detail-page__meta'));
    expect(meta.nativeElement.textContent).toContain('Madrid');
    expect(meta.nativeElement.textContent).toContain('Spain');
    expect(meta.nativeElement.textContent).toContain('Aena');
    expect(meta.nativeElement.textContent).toContain('1931');
  });

  it('should show error when error() has value', async () => {
    mockFacade.loadingDetail.set(false);
    mockFacade.selectedAirport.set(null);
    mockFacade.error.set('No airport found');

    fixture.detectChanges();
    await fixture.whenStable();

    const errorEl = fixture.debugElement.query(By.css('.airport-detail-page__error'));
    expect(errorEl).toBeTruthy();
    expect(errorEl.attributes['role']).toBe('alert');
    expect(errorEl.nativeElement.textContent).toContain('No airport found');
  });

  it('should show empty state when not loading, no airport and no error', async () => {
    mockFacade.loadingDetail.set(false);

    fixture.detectChanges();
    await fixture.whenStable();

    const emptyEl = fixture.debugElement.query(By.css('.airport-detail-page__empty'));
    expect(emptyEl).toBeTruthy();
    expect(emptyEl.nativeElement.textContent).toContain('No airport found.');

    const backLink = fixture.debugElement.query(By.css('a.btn-link'));
    expect(backLink).toBeTruthy();
  });
});

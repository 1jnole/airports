import { Location, NgOptimizedImage } from '@angular/common';
import { Component, inject, Signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { AuthFacade } from '@features/auth/data-access/facade/auth.facade';
import { deepestChild } from '@shared/utils/utils.function';

@Component({
  selector: 'app-header',
  imports: [NgOptimizedImage],
  templateUrl: './app-header.html',
  styleUrl: './app-header.scss',
})
export class AppHeader {
  private readonly authFacade = inject(AuthFacade);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly location = inject(Location);

  readonly userName: Signal<string | null> = this.authFacade.username;

  readonly showBackButton = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => deepestChild(this.route).snapshot?.data['showBackButton'] === true),
    ),
    { initialValue: deepestChild(this.route).snapshot?.data['showBackButton'] === true },
  );

  goBack(): void {
    this.location.back();
  }

  logout(): void {
    this.authFacade.logout();
    void this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}

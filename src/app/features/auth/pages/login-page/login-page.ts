import { ActivatedRoute, Router } from '@angular/router';
import { Component, inject, OnInit } from '@angular/core';
import { AuthFacade } from '@features/auth/data-access/facade/auth.facade';
import { LoginForm } from '@features/auth/ui/login-form/login-form';
import { LoginFormData } from '@features/auth/domain/interfaces/login-form.interface';

@Component({
  selector: 'app-login-page',
  imports: [LoginForm],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage implements OnInit {
  private readonly authFacade = inject(AuthFacade);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  ngOnInit(): void {
    if (this.authFacade.isLoggedIn()) {
      void this.router.navigateByUrl('/airports');
    }
  }

  onLogin(data: LoginFormData): void {
    this.authFacade.login(data.username, data.securityKey);
    const url: string = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/airports';
    this.router.navigateByUrl(url, { replaceUrl: true });
  }
}

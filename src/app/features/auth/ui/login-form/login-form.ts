import { Component, inject, output } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { LoginFormData } from '@features/auth/domain/interfaces/login-form.interface';

@Component({
  selector: 'app-login-form',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './login-form.html',
  styleUrl: './login-form.scss',
})
export class LoginForm {
  private readonly fb = inject(FormBuilder);
  readonly submitLogin = output<LoginFormData>();

  readonly form = this.fb.nonNullable.group({
    username: ['', Validators.required],
    securityKey: ['', Validators.required],
  });

  readonly username = this.form.controls.username;
  readonly securityKey = this.form.controls.securityKey;

  onSubmit(): void {
    if (!this.form.valid) {
      this.form.markAllAsTouched();
      return;
    }

    const { username, securityKey } = this.form.getRawValue();
    this.submitLogin.emit({ username, securityKey });
  }
}

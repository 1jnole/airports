import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppHeader } from '../app-header/app-header';
import { AppSidebar } from '../app-sidebar/app-sidebar';
import { AppFooter } from '../app-footer/app-footer';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, AppHeader, AppSidebar, AppFooter],
  templateUrl: './app-layout.html',
  styleUrl: './app-layout.scss',
})
export class AppLayout {}

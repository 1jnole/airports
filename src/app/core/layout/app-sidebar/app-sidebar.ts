import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, NgOptimizedImage],
  templateUrl: './app-sidebar.html',
  styleUrl: './app-sidebar.scss',
})
export class AppSidebar {
  readonly items: ReadonlyArray<{ id: string; label: string; link?: string }> = [
    { id: 'airports', label: 'Airports', link: '/airports' },
    { id: 'm2', label: 'Menu Item 2' },
    { id: 'm3', label: 'Menu Item 3' },
    { id: 'm4', label: 'Menu Item 4' },
    { id: 'm5', label: 'Menu Item 5' },
    { id: 'm6', label: 'Menu Item 6' },
  ];
}

import { Component, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';

/** Figma "Nav Bar Top" (desktop, 124px) and the mobile "Profil + Search" block. */
@Component({
  imports: [NgTemplateOutlet, RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
  host: {
    // stays pinned while the page scrolls; z-40 keeps it above the filters' dropdowns (z-30)
    class: 'sticky top-0 z-40 block',
  },
})
export class Header {
  /** Demo state for the red dot on the bell (Figma "Notif"). */
  protected hasNotifications = signal(true);
}

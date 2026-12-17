import { Component, computed, input, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Button } from '../../button/button';
import { RouterLink } from '@angular/router';
import { ICarData } from '../../models/car';

@Component({
  imports: [Button, DecimalPipe, RouterLink],
  selector: 'app-card',
  styleUrl: './card.css',
  host: {
    '[class]': 'hostClass()',
  },
  templateUrl: './card.html',
})
export class Card {
  public data = input.required<ICarData>();
  /**
   * 'vertical'   – always stacked (Figma "Popular Car", used in scrolling rows).
   * 'responsive' – horizontal on mobile, stacked from md up (Figma "Recomendation Car").
   */
  public orientation = input<'vertical' | 'responsive'>('responsive');

  protected isChecked = signal<boolean>(false);
  protected vertical = computed(() => this.orientation() === 'vertical');
  protected heartClass = computed(
    () =>
      (this.vertical() ? 'size-6 ' : 'size-4 ') +
      (this.isChecked()
        ? 'stroke-0 text-error-dark-500'
        : 'stroke-secondary-light-300 stroke-[1.5] text-transparent'),
  );
  protected hostClass = computed(() =>
    this.vertical() ? 'block shrink-0 w-60 md:w-76' : 'block w-full',
  );
}

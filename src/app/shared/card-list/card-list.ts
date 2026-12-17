import { Component, computed, input } from '@angular/core';
import { SlicePipe } from '@angular/common';
import { Card } from './card/card';
import { CardSkeleton } from './card-skeleton/card-skeleton';
import { ICarData } from '../models/car';

@Component({
  imports: [Card, CardSkeleton, SlicePipe],
  selector: 'app-card-list',
  styleUrl: './card-list.css',
  templateUrl: './card-list.html',
  // columns follow the space the list gets, not the window (it sits beside a sidebar on /cars)
  host: { class: '@container block' },
})
export class CardList {
  public cardData = input.required<ICarData[]>();
  public maxShowedItems = input<number>();
  public isOverflowed = input<boolean>(false);
  /** Shows placeholder cards instead of `cardData`. */
  public loading = input(false);
  /** How many placeholders to show; defaults to `maxShowedItems`, else 4. */
  public skeletonCount = input<number>();

  protected skeletonSlots = computed(() =>
    Array.from({ length: this.skeletonCount() ?? this.maxShowedItems() ?? 4 }, (_, i) => i),
  );
}

export type { ICarData } from '../models/car';

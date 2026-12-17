import { Component, computed, input } from '@angular/core';
import { Skeleton } from '../../skeleton/skeleton';

/** Loading placeholder with the same box sizes as `app-card`, so nothing jumps when cars arrive. */
@Component({
  imports: [Skeleton],
  selector: 'app-card-skeleton',
  templateUrl: './card-skeleton.html',
  host: {
    '[class]': 'hostClass()',
    'aria-hidden': 'true',
  },
})
export class CardSkeleton {
  /** Same meaning as `app-card`'s orientation. */
  public orientation = input<'vertical' | 'responsive'>('responsive');

  protected vertical = computed(() => this.orientation() === 'vertical');
  protected hostClass = computed(() =>
    this.vertical() ? 'block shrink-0 w-60 md:w-76' : 'block w-full',
  );
  protected readonly specs = [0, 1, 2];
}

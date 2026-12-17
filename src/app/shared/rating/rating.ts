import { Component, computed, input } from '@angular/core';

/** Read-only 0–5 star rating (Figma "ic-actions-star"). */
@Component({
  selector: 'app-rating',
  host: {
    class: 'inline-flex items-center gap-0.5',
    role: 'img',
    '[attr.aria-label]': '"Rated " + value() + " out of " + max()',
  },
  template: `
    @for (filled of stars(); track $index) {
      <img
        [src]="filled ? '/svgs/star.svg' : '/svgs/star-outline.svg'"
        [style.width.px]="size()"
        [style.height.px]="size()"
        [style.padding.px]="size() / 10"
        alt=""
      />
    }
  `,
})
export class Rating {
  public value = input.required<number>();
  public max = input(5);
  /** Box size of each star in px (Figma: 20 on desktop) */
  public size = input(20);

  protected stars = computed(() =>
    Array.from({ length: this.max() }, (_, i) => i < Math.round(this.value())),
  );
}

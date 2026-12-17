import { Component, computed, input, model } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Skeleton } from '../skeleton/skeleton';

export interface IFilterOption<T> {
  value: T;
  label: string;
  /** Shown as "(n)" when known. */
  count?: number;
}

let nextId = 0;

/** Figma "Nav Bar Side": Type and Capacity checklists plus a max-price slider. */
@Component({
  imports: [DecimalPipe, Skeleton],
  selector: 'app-category-filters',
  styleUrl: './category-filters.css',
  templateUrl: './category-filters.html',
  host: { class: 'block' },
})
export class CategoryFilters {
  /** Values are backend car type ids (what `CarTypeIds` expects). */
  public types = input.required<IFilterOption<number>[]>();
  public capacities = input.required<IFilterOption<number>[]>();
  public priceMin = input(0);
  /** null until the price range is known: the slider waits, showing a placeholder. */
  public priceMax = input.required<number | null>();

  /** Empty means "all". */
  public selectedTypes = model<number[]>([]);
  public selectedCapacities = model<number[]>([]);
  public maxPrice = model.required<number>();

  protected readonly uid = `category-filters-${nextId++}`;

  protected pricePercent = computed(() => {
    const span = (this.priceMax() ?? 0) - this.priceMin();
    return span > 0 ? ((this.maxPrice() - this.priceMin()) / span) * 100 : 100;
  });

  protected toggleType(value: number): void {
    this.selectedTypes.update((list) => toggle(list, value));
  }

  protected toggleCapacity(value: number): void {
    this.selectedCapacities.update((list) => toggle(list, value));
  }

  protected setMaxPrice(event: Event): void {
    this.maxPrice.set(Number((event.target as HTMLInputElement).value));
  }
}

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

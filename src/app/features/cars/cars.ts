import { Component, DestroyRef, computed, inject, linkedSignal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Button } from '../../shared/button/button';
import { CardList } from '../../shared/card-list/card-list';
import { CategoryFilters, IFilterOption } from '../../shared/category-filters/category-filters';
import { Filters } from '../../shared/filters/filters';
import { LoadError } from '../../shared/load-error/load-error';
import { ICarData } from '../../shared/models/car';
import { ICarCardsQuery } from '../../shared/models/car-api';
import { fromCard } from '../../shared/services/car-mapper';
import { CarTypesApi } from '../../shared/services/car-types-api';
import { CarsApi } from '../../shared/services/cars-api';
import { Skeleton } from '../../shared/skeleton/skeleton';

const PAGE_SIZE = 9;
/** The price slider asks the backend once it has been still this long, not on every pixel. */
export const PRICE_DEBOUNCE_MS = 300;
/** Seat counts offered in the sidebar. */
export const CAPACITIES = [2, 4, 6];

interface IPriceBounds {
  min: number;
  max: number;
}

/**
 * Figma "HF - Category Car Rent": sidebar filters + catalogue grid, filtered by the backend.
 * Calls only GET /api/CarType (sidebar types) and GET /api/Car/cards (results).
 */
@Component({
  imports: [Button, CardList, CategoryFilters, Filters, LoadError, Skeleton],
  selector: 'app-cars',
  styleUrl: './cars.css',
  templateUrl: './cars.html',
})
export class Cars {
  private carsApi = inject(CarsApi);
  private carTypesApi = inject(CarTypesApi);
  protected readonly pageSize = PAGE_SIZE;

  // ---- sidebar options -------------------------------------------------------------------
  private carTypes = rxResource({ stream: () => this.carTypesApi.getAll() });
  protected optionsLoading = this.carTypes.isLoading;

  protected typeOptions = computed<IFilterOption<number>[]>(() =>
    (this.carTypes.hasValue() ? this.carTypes.value() : []).map((type) => ({
      value: type.id,
      label: type.name,
    })),
  );
  protected readonly capacityOptions: IFilterOption<number>[] = CAPACITIES.map((seats) => ({
    value: seats,
    label: `${seats} Person`,
  }));

  // ---- selection -------------------------------------------------------------------------
  protected selectedTypes = signal<number[]>([]);
  protected selectedCapacities = signal<number[]>([]);
  protected filtersOpen = signal(false);
  /** Sent as MaxPrice; undefined until the user moves the slider. */
  private appliedMaxPrice = signal<number | undefined>(undefined);
  private priceTimer?: ReturnType<typeof setTimeout>;

  /** GET /api/Car/cards query. */
  private query = computed<ICarCardsQuery>(
    () => ({
      carTypeIds: [...this.selectedTypes()].sort((a, b) => a - b),
      capacities: [...this.selectedCapacities()].sort((a, b) => a - b),
      maxPrice: this.appliedMaxPrice(),
    }),
    // only a real change of filters starts a new request
    { equal: (a, b) => JSON.stringify(a) === JSON.stringify(b) },
  );

  // ---- results ---------------------------------------------------------------------------
  private results = rxResource({
    params: () => this.query(),
    stream: ({ params }) => this.carsApi.getCards(params).pipe(map((cards) => cards.map(fromCard))),
  });

  /** Last answer, kept while the next one loads so the grid doesn't flash back to skeletons. */
  protected found = linkedSignal<ICarData[] | undefined, ICarData[] | undefined>({
    source: () => (this.results.hasValue() ? this.results.value() : undefined),
    computation: (cars, previous) => cars ?? previous?.value,
  });

  /**
   * Slider range, taken from the first cards answer (no filters yet, so every car) and then
   * kept, so narrowing the results does not shrink the slider under the user's thumb.
   * null until that answer arrives: the slider is not shown before.
   */
  protected priceBounds = linkedSignal<ICarData[] | undefined, IPriceBounds | null>({
    source: this.found,
    computation: (cars, previous) => previous?.value ?? (cars ? boundsOf(cars) : null),
  });
  /** Follows the slider live, for its label. */
  protected maxPrice = linkedSignal(() => this.priceBounds()?.max ?? 0);

  protected firstLoad = computed(() => this.found() === undefined && !this.failed());
  /** New filters are on their way: the current cars stay, dimmed. */
  protected refreshing = computed(() => this.results.isLoading() && this.found() !== undefined);
  /** The cards failed: the grid shows an error with a retry. */
  protected failed = computed(() => this.results.status() === 'error');
  /** Only the type list failed: the cars still show, the Type section offers a retry. */
  protected typesFailed = computed(() => this.carTypes.status() === 'error');

  /** Back to one page whenever new results arrive. */
  private shownCount = linkedSignal({ source: this.found, computation: () => PAGE_SIZE });
  protected visible = computed(() => (this.found() ?? []).slice(0, this.shownCount()));
  protected total = computed(() => this.found()?.length ?? 0);
  protected hasMore = computed(() => this.shownCount() < this.total());

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.priceTimer));
  }

  /** Slider moved: update the label now, ask the backend once the slider rests. */
  protected onMaxPrice(value: number): void {
    this.maxPrice.set(value);
    clearTimeout(this.priceTimer);
    this.priceTimer = setTimeout(() => this.appliedMaxPrice.set(value), PRICE_DEBOUNCE_MS);
  }

  protected skeletonRows(count: number): number[] {
    return Array.from({ length: count }, (_, i) => i);
  }

  protected reloadTypes(): void {
    this.carTypes.reload();
  }

  protected reload(): void {
    this.results.reload();
  }

  protected showMore(): void {
    this.shownCount.update((n) => n + PAGE_SIZE);
  }

  protected resetFilters(): void {
    clearTimeout(this.priceTimer);
    this.selectedTypes.set([]);
    this.selectedCapacities.set([]);
    this.appliedMaxPrice.set(undefined);
    this.maxPrice.set(this.priceBounds()?.max ?? 0);
  }
}

function boundsOf(cars: ICarData[]): IPriceBounds {
  const prices = cars.map((car) => car.price);
  return prices.length
    ? { min: Math.min(...prices), max: Math.max(...prices) }
    : { min: 0, max: 0 };
}

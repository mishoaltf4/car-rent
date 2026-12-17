import { Service, computed, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Observable, map } from 'rxjs';
import { ICarData } from '../models/car';
import { fromCar, fromCard } from './car-mapper';
import { CarsApi } from './cars-api';

/** The car list every page shares, loaded once from the backend. */
@Service()
export class CarsService {
  private api = inject(CarsApi);

  private cards = rxResource({ stream: () => this.api.getCards() });

  public readonly cars = computed<ICarData[]>(() =>
    this.cards.hasValue() ? this.cards.value().map(fromCard) : [],
  );
  /** True while the list is being fetched; pages show skeletons meanwhile. */
  public readonly loading = this.cards.isLoading;
  /** True when the backend could not be reached or answered with an error. */
  public readonly failed = computed(() => this.cards.status() === 'error');

  public reload(): void {
    this.cards.reload();
  }

  /** One full car for the detail page. Errors with status 404 when it does not exist. */
  public getById(id: number): Observable<ICarData> {
    return this.api.getById(id).pipe(map(fromCar));
  }
}

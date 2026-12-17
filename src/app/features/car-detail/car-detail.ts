import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, effect, inject, input, linkedSignal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { DecimalPipe, NgOptimizedImage } from '@angular/common';
import { Title } from '@angular/platform-browser';
import { of } from 'rxjs';
import { RouterLink } from '@angular/router';
import { Button } from '../../shared/button/button';
import { CardList } from '../../shared/card-list/card-list';
import { Rating } from '../../shared/rating/rating';
import { LoadError } from '../../shared/load-error/load-error';
import { CarsService } from '../../shared/services/cars';
import { Skeleton } from '../../shared/skeleton/skeleton';

@Component({
  imports: [
    Button,
    CardList,
    LoadError,
    Rating,
    RouterLink,
    Skeleton,
    DecimalPipe,
    NgOptimizedImage,
  ],
  selector: 'app-car-detail',
  styleUrl: './car-detail.css',
  templateUrl: './car-detail.html',
})
export class CarDetail {
  private carsService = inject(CarsService);
  private title = inject(Title);

  /** From the route: /cars/:id */
  public id = input.required<string>();

  /** GET /api/Car/{id}; ids that are not whole numbers never reach the backend. */
  private carResource = rxResource({
    params: () => Number(this.id()),
    stream: ({ params: id }) => (Number.isInteger(id) ? this.carsService.getById(id) : of(null)),
  });

  protected loading = this.carResource.isLoading;
  protected car = computed(() =>
    this.carResource.hasValue() ? (this.carResource.value() ?? undefined) : undefined,
  );
  /** 404 (or a bad id) shows "Car not found"; any other failure offers a retry. */
  protected failed = computed(() => {
    const error = this.carResource.error();
    return !!error && !(error instanceof HttpErrorResponse && error.status === 404);
  });
  protected listLoading = this.carsService.loading;

  protected isFavorite = linkedSignal({ source: this.id, computation: () => false });
  /** 0 = the blue hero view, 1+ = gallery photos. Resets when another car opens. */
  protected activeView = linkedSignal({ source: this.id, computation: () => 0 });

  protected gallery = computed(() => this.car()?.gallery ?? []);

  protected heroTitle = computed(() => {
    const type = this.car()?.type ?? '';
    return `${type === 'Sport' ? 'Sports' : type} car with the best design and acceleration`;
  });

  protected description = computed(() => {
    const car = this.car();
    if (!car) return '';
    return (
      car.description ??
      `The ${car.name} pairs a ${car.liter}L tank with a ${car.transmisionType.toLowerCase()} gearbox and room for ${car.seats} people, a comfortable and reliable choice for your next trip.`
    );
  });

  protected specs = computed(() => {
    const car = this.car();
    if (!car) return [];
    return [
      { label: 'Type Car', value: car.type },
      { label: 'Capacity', value: `${car.seats} Person` },
      { label: 'Steering', value: car.transmisionType },
      { label: 'Gasoline', value: `${car.liter}L` },
    ];
  });

  private otherCars = computed(() => this.carsService.cars().filter((car) => car.id !== this.id()));
  protected recentCars = computed(() => this.otherCars().slice(0, 4));
  /** Cars not already shown under "Recent Car": same type first, then the rest. */
  protected recommendedCars = computed(() => {
    const type = this.car()?.type;
    const recent = new Set(this.recentCars().map((car) => car.id));
    const others = this.otherCars().filter((car) => !recent.has(car.id));
    return [
      ...others.filter((car) => car.type === type),
      ...others.filter((car) => car.type !== type),
    ].slice(0, 4);
  });

  protected reload(): void {
    this.carResource.reload();
  }

  constructor() {
    effect(() => {
      if (this.loading() || this.failed()) return;
      const car = this.car();
      this.title.setTitle(car ? `${car.name} | MORENT` : 'Car not found | MORENT');
    });
  }
}

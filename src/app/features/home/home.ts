import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '../../shared/button/button';
import { CardList } from '../../shared/card-list/card-list';
import { CarsService } from '../../shared/services/cars';
import { Filters, IRentFilters } from '../../shared/filters/filters';
import { LoadError } from '../../shared/load-error/load-error';

@Component({
  imports: [Button, CardList, Filters, LoadError, RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  private carsService = inject(CarsService);
  public cars = this.carsService.cars;
  protected loading = this.carsService.loading;
  protected failed = this.carsService.failed;

  protected reload(): void {
    this.carsService.reload();
  }
  public filters = signal<IRentFilters | null>(null);

  protected onFiltersChange(filters: IRentFilters): void {
    this.filters.set(filters);
  }
}

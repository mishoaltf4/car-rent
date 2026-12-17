import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ICarTypeResponse } from '../../shared/models/car-api';

/** Relative, like CarsApi: `ng serve` proxies `/api` to the backend. */
const CAR_TYPES_URL = '/api/CarType';

/** The backend's car types: the ids `GET /api/Car/cards?CarTypeIds=` filters by. */
@Service()
export class CarTypesApi {
  private http = inject(HttpClient);

  /** GET /api/CarType */
  public getAll(): Observable<ICarTypeResponse[]> {
    return this.http.get<ICarTypeResponse[]>(CAR_TYPES_URL);
  }
}

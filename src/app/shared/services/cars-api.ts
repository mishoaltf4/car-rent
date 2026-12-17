import { HttpClient, HttpParams } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ICarCardResponse, ICarCardsQuery, ICarRequest, ICarResponse } from '../models/car-api';

/**
 * Relative on purpose: in development `ng serve` proxies `/api` to the backend
 * (see proxy.conf.json), so the browser needs no CORS and accepts the dev certificate.
 */
const CARS_URL = '/api/Car';

/** One method per endpoint of the backend's "Car" tag. No state, no mapping. */
@Service()
export class CarsApi {
  private http = inject(HttpClient);

  /** GET /api/Car/cards */
  public getCards(query: ICarCardsQuery = {}): Observable<ICarCardResponse[]> {
    return this.http.get<ICarCardResponse[]>(`${CARS_URL}/cards`, { params: toParams(query) });
  }

  /** GET /api/Car */
  public getAll(): Observable<ICarResponse[]> {
    return this.http.get<ICarResponse[]>(CARS_URL);
  }

  /** GET /api/Car/{id} (404 when there is no such car) */
  public getById(id: number): Observable<ICarResponse> {
    return this.http.get<ICarResponse>(`${CARS_URL}/${id}`);
  }

  /** POST /api/Car */
  public create(car: ICarRequest): Observable<ICarResponse> {
    return this.http.post<ICarResponse>(CARS_URL, car);
  }

  /** PUT /api/Car/{id} */
  public update(id: number, car: ICarRequest): Observable<ICarResponse> {
    return this.http.put<ICarResponse>(`${CARS_URL}/${id}`, car);
  }

  /** DELETE /api/Car/{id} */
  public delete(id: number): Observable<void> {
    return this.http.delete<void>(`${CARS_URL}/${id}`);
  }
}

/** `{ carTypeIds: [1, 2], take: 4 }` → `CarTypeIds=1&CarTypeIds=2&Take=4` (ASP.NET binding names). */
function toParams(query: ICarCardsQuery): HttpParams {
  let params = new HttpParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null || value === '') continue;
    const name = key[0].toUpperCase() + key.slice(1);
    for (const item of Array.isArray(value) ? value : [value]) {
      params = params.append(name, String(item));
    }
  }
  return params;
}

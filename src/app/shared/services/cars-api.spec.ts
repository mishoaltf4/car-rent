import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { CarsApi } from './cars-api';

describe('CarsApi', () => {
  let api: CarsApi;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    api = TestBed.inject(CarsApi);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('sends card filters with the backend parameter names, skipping empty ones', () => {
    api.getCards({ carTypeIds: [1, 2], maxPrice: 100, search: '', take: 4 }).subscribe();
    const req = http.expectOne((r) => r.url === '/api/Car/cards');
    expect(req.request.urlWithParams).toBe(
      '/api/Car/cards?CarTypeIds=1&CarTypeIds=2&MaxPrice=100&Take=4',
    );
    req.flush([]);
  });

  it('uses the right method and URL for each endpoint', () => {
    const body = { brand: 'BMW', model: 'X5' };
    api.getById(5).subscribe();
    api.update(5, body).subscribe();
    api.delete(5).subscribe();
    api.create(body).subscribe();

    http.expectOne({ method: 'GET', url: '/api/Car/5' }).flush({});
    expect(http.expectOne({ method: 'PUT', url: '/api/Car/5' }).request.body).toEqual(body);
    http.expectOne({ method: 'DELETE', url: '/api/Car/5' }).flush(null);
    expect(http.expectOne({ method: 'POST', url: '/api/Car' }).request.body).toEqual(body);
  });
});

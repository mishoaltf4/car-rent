import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  TestRequest,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { CarDetail } from './car-detail';
import { CARDS, NISSAN } from '../../shared/testing/cars-fixture';

describe('CarDetail', () => {
  let fixture: ComponentFixture<CarDetail>;
  let host: HTMLElement;
  let http: HttpTestingController;

  /** Opens /cars/:id, answers the shared list request and, when given, the detail request. */
  const render = async (id: string, answer?: (req: TestRequest) => void) => {
    fixture.componentRef.setInput('id', id);
    TestBed.tick();
    http.match('/api/Car/cards').forEach((req) => req.flush(CARDS));
    if (answer) answer(http.expectOne(`/api/Car/${id}`));
    await fixture.whenStable();
  };
  const nissan = (req: TestRequest) => req.flush(NISSAN);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarDetail],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(CarDetail);
    host = fixture.nativeElement;
  });

  afterEach(() => http.verify());

  it('shows the car from the backend', async () => {
    await render('2', nissan);

    expect(host.querySelector('#car-name')?.textContent).toContain('Nissan GT - R');
    expect(host.textContent).toContain('$80.00/');
    expect(host.textContent).toContain('$100.00');
    expect(host.textContent).toContain('NISMO');
    expect(host.textContent).toContain('Rated 4.5 out of 5 by 2');
  });

  it('switches the main view from the gallery thumbnails', async () => {
    await render('2', nissan);
    const thumbs = host.querySelectorAll<HTMLButtonElement>('.thumb');
    expect(thumbs.length).toBe(3); // main view + 2 extra photos (main photo not repeated)

    thumbs[1].click();
    await fixture.whenStable();
    expect(thumbs[1].getAttribute('aria-pressed')).toBe('true');
    expect(host.querySelector('h1')).toBeNull();
  });

  it('does not list the current car among recent cars', async () => {
    await render('2', nissan);
    const names = [...host.querySelectorAll('app-card .card-link')].map((a) =>
      a.textContent?.trim(),
    );
    expect(names.length).toBeGreaterThan(0);
    expect(names).not.toContain('Nissan GT - R');
  });

  it('shows a not-found message when the backend answers 404', async () => {
    await render('999', (req) => req.flush(null, { status: 404, statusText: 'Not Found' }));
    expect(host.textContent).toContain('Car not found');
  });

  it('does not call the backend for an id that is not a number', async () => {
    await render('does-not-exist');
    http.expectNone('/api/Car/does-not-exist');
    expect(host.textContent).toContain('Car not found');
  });

  it('offers a retry when the backend fails', async () => {
    await render('2', (req) => req.flush('boom', { status: 500, statusText: 'Server Error' }));
    expect(host.textContent).toContain("Couldn't load this car");
  });
});

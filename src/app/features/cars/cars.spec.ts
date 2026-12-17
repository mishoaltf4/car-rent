import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  TestRequest,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { Cars, PRICE_DEBOUNCE_MS } from './cars';
import { CARDS, CAR_TYPES, TYPE_IDS } from '../../shared/testing/cars-fixture';

describe('Cars', () => {
  let fixture: ComponentFixture<Cars>;
  let host: HTMLElement;
  let http: HttpTestingController;

  const cardNames = () =>
    [...host.querySelectorAll('app-card .card-link')].map((a) => a.textContent?.trim());
  const checkbox = (label: string) =>
    [...host.querySelectorAll<HTMLLabelElement>('app-category-filters label.option')]
      .find((l) => l.textContent?.includes(label))!
      .querySelector('input') as HTMLInputElement;
  const showMore = () => host.querySelector<HTMLElement>('app-button.show-more button');

  /** The next GET /api/Car/cards the page sends. */
  const cardsRequest = (): TestRequest => {
    TestBed.tick();
    return http.expectOne((req) => req.url === '/api/Car/cards');
  };
  const answer = async (req: TestRequest, body: object = CARDS) => {
    req.flush(body);
    await fixture.whenStable();
  };
  /** First visit: the sidebar types (GET /api/CarType) and the unfiltered cards. */
  const open = async () => {
    const cards = cardsRequest();
    http.expectOne('/api/CarType').flush(CAR_TYPES);
    await answer(cards);
    return cards;
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cars],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Cars);
    host = fixture.nativeElement;
  });

  afterEach(() => http.verify());

  it('shows skeletons until the backend answers, then asks for all cars', async () => {
    TestBed.tick();
    fixture.detectChanges();
    expect(host.querySelectorAll('app-card-skeleton').length).toBe(9);

    const first = await open();
    expect(first.request.urlWithParams).toBe('/api/Car/cards');
    expect(host.querySelectorAll('app-card-skeleton').length).toBe(0);
  });

  it('calls only /api/CarType and /api/Car/cards', async () => {
    await open();
    http.expectNone('/api/Car');
  });

  it('lists the backend car types and the fixed capacities 2, 4 and 6', async () => {
    await open();
    const labels = [...host.querySelectorAll('app-category-filters label.option')].map((l) =>
      l.textContent?.trim(),
    );
    expect(labels).toEqual([...CAR_TYPES.map((t) => t.name), '2 Person', '4 Person', '6 Person']);
  });

  it('shows the price slider only once the cards have arrived, ranging over their prices', async () => {
    const cards = cardsRequest();
    http.expectOne('/api/CarType').flush(CAR_TYPES);
    TestBed.tick();
    fixture.detectChanges();
    expect(host.querySelector('input[type="range"]')).toBeNull(); // types are in, cards are not

    await answer(cards);
    const range = host.querySelector<HTMLInputElement>('input[type="range"]')!;
    expect([range.min, range.max, range.value]).toEqual(['60', '180', '180']);
    expect(host.textContent).toContain('Max. $180.00');
  });

  it('shows the first 9 cars and the total, then more on "Show more car"', async () => {
    await open();
    expect(cardNames().length).toBe(9);
    expect(host.textContent).toContain(`${CARDS.length} Car`);

    showMore()!.click();
    await fixture.whenStable();

    expect(cardNames().length).toBe(CARDS.length);
    expect(showMore()).toBeNull();
  });

  it('lets the backend filter by type id and capacity', async () => {
    await open();

    checkbox('Sport').click();
    const sport = cardsRequest();
    expect(sport.request.urlWithParams).toBe(`/api/Car/cards?CarTypeIds=${TYPE_IDS['Sport']}`);
    await answer(
      sport,
      CARDS.filter((c) => c.carType === 'Sport'),
    );
    expect(cardNames()).toContain('Koenigsegg');
    expect(cardNames()).not.toContain('CR - V');

    checkbox('4 Person').click();
    const both = cardsRequest();
    expect(both.request.urlWithParams).toBe(
      `/api/Car/cards?CarTypeIds=${TYPE_IDS['Sport']}&Capacities=4`,
    );
    await answer(both, []);
    expect(host.textContent).toContain('No cars match these filters');
  });

  it('sends the max price once the slider stops moving', async () => {
    await open();
    const range = host.querySelector<HTMLInputElement>('input[type="range"]')!;
    for (const value of ['120', '90', '80']) {
      range.value = value;
      range.dispatchEvent(new Event('input'));
    }
    fixture.detectChanges();
    expect(host.textContent).toContain('Max. $80.00'); // label follows at once
    TestBed.tick();
    http.expectNone((req) => req.url === '/api/Car/cards'); // the backend does not, yet

    await new Promise((resolve) => setTimeout(resolve, PRICE_DEBOUNCE_MS + 50));
    const priced = cardsRequest();
    expect(priced.request.urlWithParams).toBe('/api/Car/cards?MaxPrice=80');
    await answer(
      priced,
      CARDS.filter((c) => c.pricePerDay <= 80),
    );
    expect(cardNames()).not.toContain('Koenigsegg'); // $99
    expect(cardNames()).toContain('Nissan GT - R'); // $80
  });

  it('offers a retry when the backend fails', async () => {
    const cards = cardsRequest();
    http.expectOne('/api/CarType').flush(CAR_TYPES);
    cards.flush('boom', { status: 500, statusText: 'Server Error' });
    await fixture.whenStable();
    expect(host.textContent).toContain("Couldn't load cars");

    [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Try again'))!.click();
    await answer(cardsRequest());
    expect(cardNames().length).toBe(9);
  });

  it('still shows the cars when only the car types fail, and retries just those', async () => {
    const cards = cardsRequest();
    http.expectOne('/api/CarType').flush(null, { status: 404, statusText: 'Not Found' });
    await answer(cards);
    expect(cardNames().length).toBe(9);
    expect(host.textContent).toContain('Car types could not be loaded');

    [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Try again'))!.click();
    TestBed.tick();
    http.expectOne('/api/CarType').flush(CAR_TYPES);
    await fixture.whenStable();
    expect(host.textContent).not.toContain('Car types could not be loaded');
    expect(checkbox('Sport')).toBeTruthy();
  });
});

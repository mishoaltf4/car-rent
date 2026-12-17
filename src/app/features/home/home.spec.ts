import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { Home } from './home';
import { CARDS } from '../../shared/testing/cars-fixture';

describe('Home', () => {
  let fixture: ComponentFixture<Home>;
  let host: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    host = fixture.nativeElement;
    TestBed.tick();
    TestBed.inject(HttpTestingController).expectOne('/api/Car/cards').flush(CARDS);
    await fixture.whenStable();
  });

  it('shows backend cars in the popular row (4) and the recommended grid (8)', () => {
    expect(host.querySelectorAll('app-card').length).toBe(12);
    expect(host.textContent).toContain('Koenigsegg');
  });
});

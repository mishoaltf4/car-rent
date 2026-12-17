import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Filters, IRentFilters } from './filters';

describe('Filters', () => {
  let component: Filters;
  let fixture: ComponentFixture<Filters>;
  let host: HTMLElement;
  let emitted: IRentFilters[];

  const triggers = () => host.querySelectorAll<HTMLButtonElement>('.field-trigger');
  const popover = () => host.querySelector<HTMLElement>('.popover');
  const click = async (el: Element | null | undefined) => {
    (el as HTMLElement).click();
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Filters],
    }).compileComponents();

    fixture = TestBed.createComponent(Filters);
    component = fixture.componentInstance;
    host = fixture.nativeElement;
    emitted = [];
    component.filtersChange.subscribe((f) => emitted.push(f));
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(popover()).toBeNull();
  });

  it('picks a location from the dropdown and closes it', async () => {
    await click(triggers()[0]);
    expect(triggers()[0].getAttribute('aria-expanded')).toBe('true');

    const jakarta = [...popover()!.querySelectorAll('button')].find((b) =>
      b.textContent?.includes('Jakarta'),
    );
    await click(jakarta);

    expect(popover()).toBeNull();
    expect(emitted.at(-1)?.pickUp.location).toBe('Jakarta');
    expect(triggers()[0].textContent).toContain('Jakarta');
  });

  it('picks a date from the calendar and a time slot', async () => {
    await click(triggers()[1]);
    const day = popover()!.querySelector<HTMLButtonElement>('.day:not([disabled])');
    await click(day);
    expect(emitted.at(-1)?.pickUp.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);

    await click(triggers()[2]);
    const slot = [...popover()!.querySelectorAll('button')].find(
      (b) => b.textContent?.trim() === '07.00',
    );
    await click(slot);
    expect(emitted.at(-1)?.pickUp.time).toBe('07:00');
    expect(triggers()[2].textContent).toContain('07.00');
  });

  it('closes on an outside click and swaps pick-up with drop-off', async () => {
    await click(triggers()[0]);
    document.body.click();
    await fixture.whenStable();
    expect(popover()).toBeNull();

    await click(triggers()[0]);
    await click(popover()!.querySelector('button'));
    await click(host.querySelector('button.swap'));

    expect(emitted.at(-1)?.pickUp.location).toBe('');
    expect(emitted.at(-1)?.dropOff.location).toBe('Semarang');
  });
});

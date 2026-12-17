import { Component, ElementRef, computed, inject, input, output, signal } from '@angular/core';
import { DatePipe } from '@angular/common';

export interface IRentPoint {
  location: string;
  /** yyyy-MM-dd */
  date: string;
  /** HH:mm */
  time: string;
}

export interface IRentFilters {
  pickUp: IRentPoint;
  dropOff: IRentPoint;
}

type PanelKey = keyof IRentFilters;
type PointField = keyof IRentPoint;

interface OpenField {
  panel: PanelKey;
  field: PointField;
}

interface CalendarDay {
  iso: string;
  day: number;
  disabled: boolean;
  today: boolean;
}

const emptyPoint = (): IRentPoint => ({ location: '', date: '', time: '' });
const pad = (n: number) => String(n).padStart(2, '0');
const toIso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const monthOf = (iso: string) => new Date(+iso.slice(0, 4), +iso.slice(5, 7) - 1, 1);

let nextId = 0;

@Component({
  imports: [DatePipe],
  selector: 'app-filters',
  styleUrl: './filters.css',
  templateUrl: './filters.html',
  host: {
    // @container: the layout follows the space the filters get (narrower next to the /cars sidebar).
    // relative z-30: keeps the open dropdowns above the car cards that follow.
    class: '@container relative z-30 block',
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'close(true)',
  },
})
export class Filters {
  private host = inject<ElementRef<HTMLElement>>(ElementRef);

  public locations = input<string[]>([
    'Semarang',
    'Jakarta',
    'Bandung',
    'Surabaya',
    'Yogyakarta',
    'Bali',
  ]);
  /** Time slots offered in the time dropdown, "HH:mm". Default: every 30 min, 06:00–22:00. */
  public times = input<string[]>(
    Array.from({ length: 33 }, (_, i) => `${pad(6 + Math.floor(i / 2))}:${i % 2 ? '30' : '00'}`),
  );
  public filtersChange = output<IRentFilters>();

  protected readonly uid = `filters-${nextId++}`;
  protected readonly fields: {
    key: PointField;
    label: string;
    placeholder: string;
  }[] = [
    { key: 'location', label: 'Locations', placeholder: 'city' },
    { key: 'date', label: 'Date', placeholder: 'date' },
    { key: 'time', label: 'Time', placeholder: 'time' },
  ];
  protected readonly weekdays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

  protected pickUp = signal<IRentPoint>(emptyPoint());
  protected dropOff = signal<IRentPoint>(emptyPoint());
  protected open = signal<OpenField | null>(null);
  protected viewMonth = signal<Date>(monthOf(toIso(new Date())));

  protected panels = computed(() => [
    { key: 'pickUp' as const, label: 'Pick - Up', value: this.pickUp() },
    { key: 'dropOff' as const, label: 'Drop - Off', value: this.dropOff() },
  ]);

  /** Earliest selectable date for the open panel: today, and never before pick-up for drop-off. */
  protected minDate = computed(() => {
    const today = toIso(new Date());
    const pick = this.pickUp().date;
    return this.open()?.panel === 'dropOff' && pick > today ? pick : today;
  });

  protected canGoBack = computed(() => this.viewMonth() > monthOf(this.minDate()));

  protected calendar = computed<(CalendarDay | null)[]>(() => {
    const month = this.viewMonth();
    const y = month.getFullYear();
    const m = month.getMonth();
    const leading = (new Date(y, m, 1).getDay() + 6) % 7; // weeks start on Monday
    const days = new Date(y, m + 1, 0).getDate();
    const min = this.minDate();
    const today = toIso(new Date());

    const cells: (CalendarDay | null)[] = Array(leading).fill(null);
    for (let d = 1; d <= days; d++) {
      const iso = toIso(new Date(y, m, d));
      cells.push({ iso, day: d, disabled: iso < min, today: iso === today });
    }
    return cells;
  });

  protected id(panel: PanelKey, field: PointField, part = 'trigger'): string {
    return `${this.uid}-${panel}-${field}-${part}`;
  }

  protected isOpen(panel: PanelKey, field: PointField): boolean {
    const open = this.open();
    return open?.panel === panel && open.field === field;
  }

  protected toggle(panel: PanelKey, field: PointField): void {
    if (this.isOpen(panel, field)) {
      this.open.set(null);
      return;
    }
    if (field === 'date') {
      const current = this[panel]().date;
      this.open.set({ panel, field });
      this.viewMonth.set(monthOf(current || this.minDate()));
      return;
    }
    this.open.set({ panel, field });
  }

  protected shiftMonth(step: number): void {
    this.viewMonth.update((m) => new Date(m.getFullYear(), m.getMonth() + step, 1));
  }

  protected select(panel: PanelKey, field: PointField, value: string): void {
    this[panel].update((point) => ({ ...point, [field]: value }));
    // keep drop-off after pick-up
    const { pickUp, dropOff } = { pickUp: this.pickUp(), dropOff: this.dropOff() };
    if (field === 'date' && panel === 'pickUp' && dropOff.date && dropOff.date < pickUp.date) {
      this.dropOff.update((p) => ({ ...p, date: '' }));
    }
    this.close(true);
    this.emit();
  }

  protected swap(): void {
    const pickUp = this.pickUp();
    this.pickUp.set(this.dropOff());
    this.dropOff.set(pickUp);
    this.open.set(null);
    this.emit();
  }

  protected close(restoreFocus = false): void {
    const open = this.open();
    if (!open) return;
    this.open.set(null);
    if (restoreFocus) {
      this.host.nativeElement
        .querySelector<HTMLButtonElement>(`#${this.id(open.panel, open.field)}`)
        ?.focus();
    }
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (!this.host.nativeElement.contains(event.target as Node)) this.close();
  }

  private emit(): void {
    this.filtersChange.emit({ pickUp: this.pickUp(), dropOff: this.dropOff() });
  }
}

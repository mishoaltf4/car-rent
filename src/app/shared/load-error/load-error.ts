import { Component, input, output } from '@angular/core';

/** Shown when a request fails: what went wrong, plus a button to try again. */
@Component({
  selector: 'app-load-error',
  template: `
    <section
      class="flex flex-col items-center gap-4 rounded-[10px] bg-white px-6 py-16 text-center"
      role="alert"
    >
      <h2 class="text-xl font-bold text-secondary-dark-500">{{ title() }}</h2>
      <p class="max-w-md text-secondary-light-400">{{ message() }}</p>
      <button
        type="button"
        class="rounded bg-primary-dark-500 px-5 py-2.5 font-semibold text-white hover:bg-primary-dark-600 focus-visible:ring-2 focus-visible:ring-primary-light-300 focus-visible:ring-offset-2 focus-visible:outline-none"
        (click)="retry.emit()"
      >
        Try again
      </button>
    </section>
  `,
  host: { class: 'block' },
})
export class LoadError {
  public title = input("Couldn't load cars");
  public message = input('The server did not answer. Check your connection and try again.');
  public retry = output<void>();
}

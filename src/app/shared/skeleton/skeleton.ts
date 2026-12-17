import { Component } from '@angular/core';

/**
 * One grey placeholder block. Size and shape come from the classes you put on it:
 * `<app-skeleton class="h-5 w-32" />`, `<app-skeleton class="size-11 rounded-full" />`.
 * Purely visual: the region that is loading should carry `aria-busy` and a status message.
 */
@Component({
  selector: 'app-skeleton',
  template: '',
  host: {
    class: 'block rounded-md bg-secondary-light-100 animate-pulse motion-reduce:animate-none',
    'aria-hidden': 'true',
  },
})
export class Skeleton {}

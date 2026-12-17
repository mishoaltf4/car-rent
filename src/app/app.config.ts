import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withFetch()),
    provideRouter(
      routes,
      // route params (e.g. :id) arrive as component inputs
      withComponentInputBinding(),
      // opening another car starts at the top of the page
      withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
    ),
  ],
};

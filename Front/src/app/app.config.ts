import { registerLocaleData } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import localeFr from '@angular/common/locales/fr';
import {
  ApplicationConfig,
  LOCALE_ID,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { withNgxsStoragePlugin } from '@ngxs/storage-plugin';
import { provideStore } from '@ngxs/store';
import { routes } from './app.routes';
import { FAVORITES_STATE_TOKEN, FavoritesState } from './core/states/favorites/favorites.state';
import { AUTH_STATE_TOKEN, AuthState } from './features/auth/store/auth.state';

registerLocaleData(localeFr);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
    ),
    provideHttpClient(),
    // La session et les favoris sont conservés dans le localStorage pour survivre à un rechargement.
    provideStore(
      [AuthState, FavoritesState],
      withNgxsStoragePlugin({ keys: [AUTH_STATE_TOKEN, FAVORITES_STATE_TOKEN] }),
    ),
    { provide: LOCALE_ID, useValue: 'fr' },
  ],
};

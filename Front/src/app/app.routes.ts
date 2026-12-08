import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { Store } from '@ngxs/store';
import { authGuard, SIGN_IN_PATH } from './features/auth/guards/auth.guard';
import { guestGuard, HOME_PATH } from './features/auth/guards/guest.guard';
import { AuthState } from './features/auth/store/auth.state';

const landingPage = () =>
  inject(Store).selectSnapshot(AuthState.isAuthenticated) ? HOME_PATH : SIGN_IN_PATH;

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: landingPage },
  {
    path: 'pollutions',
    canMatch: [authGuard],
    loadChildren: () =>
      import('./features/pollution/pollution.routes').then((m) => m.POLLUTION_ROUTES),
  },
  {
    path: 'favoris',
    title: 'Mes favoris · Sillage',
    canMatch: [authGuard],
    loadComponent: () =>
      import('./features/favorites/favorites-page/favorites-page').then((m) => m.FavoritesPage),
  },
  {
    path: 'utilisateurs',
    title: 'Utilisateurs · Sillage',
    canMatch: [authGuard],
    loadComponent: () =>
      import('./features/auth/user-list-page/user-list-page').then((m) => m.UserListPage),
  },
  {
    path: 'inscription',
    title: 'Créer un compte · Sillage',
    loadComponent: () =>
      import('./features/auth/sign-up-page/sign-up-page').then((m) => m.SignUpPage),
  },
  {
    path: 'connexion',
    title: 'Connexion · Sillage',
    canMatch: [guestGuard],
    loadComponent: () =>
      import('./features/auth/sign-in-page/sign-in-page').then((m) => m.SignInPage),
  },
  { path: '**', redirectTo: landingPage },
];

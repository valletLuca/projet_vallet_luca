import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { AuthState } from '../store/auth.state';

export const HOME_PATH = '/pollutions';

/** Réserve une route aux visiteurs : un utilisateur déjà connecté est renvoyé vers l'accueil. */
export const guestGuard: CanMatchFn = () => {
  const store = inject(Store);
  const router = inject(Router);

  return store.selectSnapshot(AuthState.isAuthenticated) ? router.parseUrl(HOME_PATH) : true;
};

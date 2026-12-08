import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Store } from '@ngxs/store';
import { SIGN_IN_PATH } from '../../features/auth/guards/auth.guard';
import { Logout } from '../../features/auth/store/auth.actions';
import { AuthState } from '../../features/auth/store/auth.state';
import { FavoritesState } from '../states/favorites/favorites.state';

export const APP_BRAND = {
  name: 'Sillage',
  tagline: 'Signalement des pollutions',
} as const;

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './app-header.html',
  styleUrl: './app-header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppHeader {
  private readonly store = inject(Store);
  private readonly router = inject(Router);

  protected readonly brand = APP_BRAND;
  protected readonly isAuthenticated = this.store.selectSignal(AuthState.isAuthenticated);
  protected readonly username = this.store.selectSignal(AuthState.username);
  protected readonly favoritesCount = this.store.selectSignal(FavoritesState.countFavorites);

  logout(): void {
    this.store.dispatch(new Logout());
    this.router.navigate([SIGN_IN_PATH]);
  }
}

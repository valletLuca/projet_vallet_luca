import { Injectable } from '@angular/core';
import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { User } from '../models/user.model';
import { Login, Logout } from './auth.actions';

export interface AuthStateModel {
  user: User | null;
  isAuthenticated: boolean;
}

/** Nom de la tranche d'état, réutilisé comme clé de persistance par le StoragePlugin. */
export const AUTH_STATE_TOKEN = new StateToken<AuthStateModel>('auth');

const AUTH_DEFAULTS: AuthStateModel = {
  user: null,
  isAuthenticated: false,
};

@State<AuthStateModel>({
  name: AUTH_STATE_TOKEN,
  defaults: AUTH_DEFAULTS,
})
@Injectable()
export class AuthState {
  @Selector()
  static user(state: AuthStateModel): User | null {
    return state.user;
  }

  @Selector()
  static isAuthenticated(state: AuthStateModel): boolean {
    return state.isAuthenticated;
  }

  @Selector()
  static username(state: AuthStateModel): string | null {
    return state.user?.firstName ?? null;
  }

  @Action(Login)
  login(ctx: StateContext<AuthStateModel>, { payload }: Login): void {
    ctx.patchState({ user: payload, isAuthenticated: true });
  }

  @Action(Logout)
  logout(ctx: StateContext<AuthStateModel>): void {
    ctx.setState(AUTH_DEFAULTS);
  }
}

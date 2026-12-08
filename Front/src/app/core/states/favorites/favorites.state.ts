import { Injectable } from '@angular/core';
import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Pollution } from '../../../features/pollution/models/pollution.model';
import {
  AddFavorite,
  ClearFavorites,
  RemoveFavorite,
  ToggleFavorite,
  UpdateFavorite,
} from './favorites.actions';

export interface FavoritesStateModel {
  items: Pollution[];
}

/** Nom de la tranche d'état, réutilisé comme clé de persistance par le StoragePlugin. */
export const FAVORITES_STATE_TOKEN = new StateToken<FavoritesStateModel>('favorites');

const FAVORITES_DEFAULTS: FavoritesStateModel = {
  items: [],
};

@State<FavoritesStateModel>({
  name: FAVORITES_STATE_TOKEN,
  defaults: FAVORITES_DEFAULTS,
})
@Injectable()
export class FavoritesState {
  @Selector()
  static getFavorites(state: FavoritesStateModel): Pollution[] {
    return state.items;
  }

  @Selector()
  static countFavorites(state: FavoritesStateModel): number {
    return state.items.length;
  }

  /** Renvoie un prédicat, recalculé uniquement quand la liste des favoris change. */
  @Selector()
  static isFavorite(state: FavoritesStateModel): (pollutionId: number | string) => boolean {
    return (pollutionId) => state.items.some((item) => hasId(item, pollutionId));
  }

  @Action(AddFavorite)
  add(ctx: StateContext<FavoritesStateModel>, { payload }: AddFavorite): void {
    const { items } = ctx.getState();
    if (!items.some((item) => hasId(item, payload.id))) {
      ctx.patchState({ items: [...items, payload] });
    }
  }

  @Action(RemoveFavorite)
  remove(ctx: StateContext<FavoritesStateModel>, { pollutionId }: RemoveFavorite): void {
    const { items } = ctx.getState();
    if (items.some((item) => hasId(item, pollutionId))) {
      ctx.patchState({ items: items.filter((item) => !hasId(item, pollutionId)) });
    }
  }

  @Action(ClearFavorites)
  clear(ctx: StateContext<FavoritesStateModel>): void {
    ctx.setState(FAVORITES_DEFAULTS);
  }

  @Action(ToggleFavorite)
  toggle(ctx: StateContext<FavoritesStateModel>, { payload }: ToggleFavorite): void {
    const isFavorite = ctx.getState().items.some((item) => hasId(item, payload.id));
    if (isFavorite) {
      this.remove(ctx, new RemoveFavorite(payload.id));
    } else {
      this.add(ctx, new AddFavorite(payload));
    }
  }

  @Action(UpdateFavorite)
  update(ctx: StateContext<FavoritesStateModel>, { payload }: UpdateFavorite): void {
    const { items } = ctx.getState();
    if (items.some((item) => hasId(item, payload.id))) {
      ctx.patchState({ items: items.map((item) => (hasId(item, payload.id) ? payload : item)) });
    }
  }
}

/** Compare sur la forme texte : un identifiant lu dans l'URL arrive sous forme de chaîne. */
function hasId(pollution: Pollution, id: number | string): boolean {
  return String(pollution.id) === String(id);
}

import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Store } from '@ngxs/store';
import { ToggleFavorite } from '../../../../core/states/favorites/favorites.actions';
import { FavoritesState } from '../../../../core/states/favorites/favorites.state';
import { ToastService } from '../../../../core/toast/toast.service';
import { Pollution } from '../../models/pollution.model';

export type FavoriteButtonAppearance = 'icon' | 'labelled';

/** Bascule une pollution dans ou hors des favoris, avec un retour visuel et une notification. */
@Component({
  selector: 'app-favorite-button',
  templateUrl: './favorite-button.html',
  styleUrl: './favorite-button.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FavoriteButton {
  readonly pollution = input.required<Pollution>();
  readonly appearance = input<FavoriteButtonAppearance>('icon');

  private readonly store = inject(Store);
  private readonly toastService = inject(ToastService);
  private readonly isFavoriteFn = this.store.selectSignal(FavoritesState.isFavorite);

  protected readonly isFavorite = computed(() => this.isFavoriteFn()(this.pollution().id));
  protected readonly actionLabel = computed(() =>
    this.isFavorite() ? 'Retirer des favoris' : 'Ajouter aux favoris',
  );
  protected readonly popping = signal(false);

  toggle(): void {
    const pollution = this.pollution();
    const wasFavorite = this.isFavorite();
    this.store.dispatch(new ToggleFavorite(pollution));
    this.popping.set(true);
    this.toastService.show(
      wasFavorite
        ? `« ${pollution.title} » a été retiré de vos favoris.`
        : `« ${pollution.title} » a été ajouté à vos favoris.`,
    );
  }
}

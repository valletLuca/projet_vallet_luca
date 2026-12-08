import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Store } from '@ngxs/store';
import { ClearFavorites } from '../../../core/states/favorites/favorites.actions';
import { FavoritesState } from '../../../core/states/favorites/favorites.state';
import { ToastService } from '../../../core/toast/toast.service';
import { ConfirmDialog } from '../../../shared/ui/confirm-dialog/confirm-dialog';
import { PageState } from '../../../shared/ui/page-state/page-state';
import { PollutionCard } from '../../pollution/components/pollution-card/pollution-card';

@Component({
  selector: 'app-favorites-page',
  imports: [RouterLink, ConfirmDialog, PageState, PollutionCard],
  templateUrl: './favorites-page.html',
  styleUrl: './favorites-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FavoritesPage {
  private readonly store = inject(Store);
  private readonly toastService = inject(ToastService);

  protected readonly favorites = this.store.selectSignal(FavoritesState.getFavorites);
  protected readonly count = this.store.selectSignal(FavoritesState.countFavorites);
  protected readonly countLabel = computed(() => {
    const count = this.count();
    return `${count} ${count > 1 ? 'signalements suivis' : 'signalement suivi'}`;
  });
  protected readonly clearMessage = computed(() => {
    const count = this.count();
    const target =
      count > 1 ? `Les ${count} signalements suivis seront retirés` : 'Le signalement suivi sera retiré';
    return `${target} de vos favoris. Les signalements eux-mêmes ne sont pas supprimés.`;
  });
  protected readonly confirmingClear = signal(false);

  askClear(): void {
    this.confirmingClear.set(true);
  }

  confirmClear(): void {
    this.store.dispatch(new ClearFavorites());
    this.confirmingClear.set(false);
    this.toastService.show('Tous vos favoris ont été retirés.');
  }
}

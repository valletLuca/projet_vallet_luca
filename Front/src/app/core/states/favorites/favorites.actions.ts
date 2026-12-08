import { Pollution } from '../../../features/pollution/models/pollution.model';

/** Épingle une pollution dans les favoris ; sans effet si elle y figure déjà. */
export class AddFavorite {
  static readonly type = '[Favorites] Add';
  constructor(readonly payload: Pollution) {}
}

/** Retire des favoris la pollution portant cet identifiant. */
export class RemoveFavorite {
  static readonly type = '[Favorites] Remove';
  constructor(readonly pollutionId: number | string) {}
}

/** Vide intégralement la liste des favoris. */
export class ClearFavorites {
  static readonly type = '[Favorites] Clear';
}

/** Ajoute la pollution si elle n'est pas en favori, la retire sinon. */
export class ToggleFavorite {
  static readonly type = '[Favorites] Toggle';
  constructor(readonly payload: Pollution) {}
}

/** Remplace la copie d'un favori après modification du signalement ; sans effet sinon. */
export class UpdateFavorite {
  static readonly type = '[Favorites] Update';
  constructor(readonly payload: Pollution) {}
}

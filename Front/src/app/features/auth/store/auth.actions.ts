import { User } from '../models/user.model';

/** Ouvre la session de l'utilisateur renvoyé par l'API après une connexion réussie. */
export class Login {
  static readonly type = '[Auth] Login';
  constructor(readonly payload: User) {}
}

/** Ferme la session et remet l'état d'authentification à sa valeur initiale. */
export class Logout {
  static readonly type = '[Auth] Logout';
}

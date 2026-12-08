import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  SignInError,
  SignInRequest,
  SignUpError,
  SignUpRequest,
  User,
} from '../models/user.model';
import { UserService } from './user.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly userService = inject(UserService);

  private readonly usersUrl = `${environment.apiUrl}/users`;

  signUp(request: SignUpRequest): Observable<User> {
    return this.userService
      .create(request)
      .pipe(catchError((error: unknown) => throwError(() => toSignUpError(error))));
  }

  /** Vérifie les identifiants auprès de l'API. La session est ouverte par l'action `Login`. */
  signIn(request: SignInRequest): Observable<User> {
    return this.http
      .post<User>(`${this.usersUrl}/login`, request)
      .pipe(catchError((error: unknown) => throwError(() => toSignInError(error))));
  }
}

function toSignUpError(error: unknown): SignUpError {
  if (error instanceof HttpErrorResponse) {
    switch (error.status) {
      case 0:
        return new SignUpError('network');
      case 400:
        return new SignUpError('invalid-data');
      case 409:
        return new SignUpError('email-taken');
    }
  }
  return new SignUpError('server');
}

function toSignInError(error: unknown): SignInError {
  if (error instanceof HttpErrorResponse) {
    switch (error.status) {
      case 0:
        return new SignInError('network');
      case 401:
        return new SignInError('invalid-credentials');
    }
  }
  return new SignInError('server');
}

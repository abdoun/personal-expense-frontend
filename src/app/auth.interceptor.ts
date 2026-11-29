import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { environment } from '../environments/environment';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const isPublic = request.url === `${environment.apiUrl}/users/signin`
    || request.url === `${environment.apiUrl}/users/signup`;
  const token = auth.getToken();
  const authRequest = token && !isPublic
    ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : request;

  return next(authRequest).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && !isPublic) {
        auth.clear();
        router.navigate(['/userarea']);
      }
      return throwError(() => error);
    })
  );
};

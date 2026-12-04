import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class ErrorHandlingInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        console.warn(`API Error: ${error.status} - ${request.url}`);

        // Перенаправить на главную если 404 или 5xx
        if (error.status === 404 || error.status >= 500) {
          console.log('Переключение на mock-mode и перенаправление на главную...');
          window.location.href = '/events';
        }

        return throwError(() => error);
      })
    );
  }
}

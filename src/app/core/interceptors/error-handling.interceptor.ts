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
        // Only redirect on actual API errors, not on routing/navigation errors
        // Skip 404s for SPA routing (handled by app routing)
        if (error.status === 404) {
          console.warn(`API 404: ${request.url} - falling back to mock data`);
          return throwError(() => error);
        }

        if (error.status >= 500) {
          console.warn(`API Error: ${error.status} - ${request.url}`);
        }

        return throwError(() => error);
      })
    );
  }
}

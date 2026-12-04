import { Injectable } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AdminGuard {
  constructor(private router: Router) {}

  canActivate(): boolean {
    // Admin routes disabled in frontend-only mode
    this.router.navigate(['/events']);
    return false;
  }
}

export const adminGuard: CanActivateFn = () => {
  const router = inject(Router);
  router.navigate(['/events']);
  return false;
};

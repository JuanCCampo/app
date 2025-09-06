// src/app/guards/admin-guard.ts

import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    // Si el usuario está logeado, se puede ver la página
    return true;
  } else {
    // Si no está logeado, se redirige al login
    router.navigate(['/login']);
    return false;
  }
};
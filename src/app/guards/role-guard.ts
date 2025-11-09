import {CanActivateFn} from '@angular/router';
import {inject} from '@angular/core';
import {AuthService} from '../services/auth.service';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService)
  const expectedRoles: string[] = route.data['roles'] || [];
  const userRoles = authService.getRoles();
  return expectedRoles.some(role => userRoles.includes(role));


};

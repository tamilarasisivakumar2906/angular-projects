import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthService);

  const authtoken = authService.getToken();

  if(authtoken) {
    const authReq = req.clone({
      headers:req.headers.set('Authorization', 'Bearer '+authtoken)
    });

    return next(authReq);
  }
  return next(req);
};

import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { SecurityService } from './security-service';

@Injectable({
    providedIn: "root"
})
export class LoginGuard implements CanActivate {

    constructor(private securityService: SecurityService,
        private router: Router) {
    }

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
        if (this.securityService.hasToken())
            return true;
        this.router.navigate(['login']);
        return false;
    }

}